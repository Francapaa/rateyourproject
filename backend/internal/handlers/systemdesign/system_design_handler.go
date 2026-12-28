package systemdesign

import (
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"strings"
	"time"

	"github.com/franc/rateyourproject/internal/models"
	"github.com/franc/rateyourproject/internal/repository"
	analysisservices "github.com/franc/rateyourproject/internal/services/analysis"
	"github.com/franc/rateyourproject/internal/utils"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

const (
	maxDesignsPerUser  = 2
	maxDesignBodyBytes = 4 << 20
	maxDesignElements  = 400
)

type SystemDesignHandler struct {
	gemini         *analysisservices.GeminiService
	contextBuilder *analysisservices.ContextBuilderService
	designRepo     repository.SystemDesignRepository
}

type evaluateRequest struct {
	Title    string            `json:"title"`
	Brief    string            `json:"brief"`
	Elements []json.RawMessage `json:"elements"`
}

type designElement struct {
	ID            string          `json:"id"`
	Type          string          `json:"type"`
	Text          string          `json:"text"`
	X             float64         `json:"x"`
	Y             float64         `json:"y"`
	Width         float64         `json:"width"`
	Height        float64         `json:"height"`
	IsDeleted     bool            `json:"isDeleted"`
	ContainerID   *string         `json:"containerId"`
	BoundElements []boundElement  `json:"boundElements"`
	StartBinding  *elementBinding `json:"startBinding"`
	EndBinding    *elementBinding `json:"endBinding"`
	Points        [][]float64     `json:"points"`
}

type boundElement struct {
	ID   string `json:"id"`
	Type string `json:"type"`
}

type elementBinding struct {
	ElementID string `json:"elementId"`
}

func NewSystemDesignHandler(
	gemini *analysisservices.GeminiService,
	contextBuilder *analysisservices.ContextBuilderService,
	designRepo repository.SystemDesignRepository,
) *SystemDesignHandler {
	return &SystemDesignHandler{
		gemini:         gemini,
		contextBuilder: contextBuilder,
		designRepo:     designRepo,
	}
}

func (h *SystemDesignHandler) HandleEvaluateSystemDesign(c *gin.Context) {
	startSSE(c)

	userID, err := uuid.Parse(c.GetString("user_id"))
	if err != nil {
		sendDesignError(c, "Could not identify your account")
		return
	}

	count, err := h.designRepo.CountByUserID(userID.String())
	if err != nil {
		sendDesignError(c, "Could not prepare the evaluation")
		return
	}
	if count >= maxDesignsPerUser {
		sendDesignError(c, "You have reached the limit of 2 system design evaluations.")
		return
	}

	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, maxDesignBodyBytes)
	var request evaluateRequest
	if err := json.NewDecoder(c.Request.Body).Decode(&request); err != nil {
		sendDesignError(c, "Could not read the design. Try again.")
		return
	}

	brief := strings.TrimSpace(request.Brief)
	if len([]rune(brief)) < 10 {
		sendDesignError(c, "Add a system design prompt before evaluating.")
		return
	}
	if len(request.Elements) == 0 {
		sendDesignError(c, "Add components and connections to the canvas before evaluating.")
		return
	}
	if len(request.Elements) > maxDesignElements {
		sendDesignError(c, "The canvas has too many elements. Simplify it before evaluating.")
		return
	}

	elements := make([]designElement, 0, len(request.Elements))
	for _, raw := range request.Elements {
		var element designElement
		if err := json.Unmarshal(raw, &element); err != nil {
			sendDesignError(c, "Could not read the diagram elements.")
			return
		}
		if !element.IsDeleted {
			elements = append(elements, element)
		}
	}
	if len(elements) == 0 {
		sendDesignError(c, "Add components and connections to the canvas before evaluating.")
		return
	}

	diagramSummary := buildDiagramSummary(elements)
	if strings.TrimSpace(diagramSummary) == "" {
		sendDesignError(c, "Add labeled components and connections to the canvas before evaluating.")
		return
	}

	sendProgress(c, 30, "Reading your architecture…")
	if c.Request.Context().Err() != nil {
		return
	}

	profile, err := h.contextBuilder.ResolveUserProfile(userID.String())
	if err != nil {
		sendDesignError(c, "Could not prepare the evaluation")
		return
	}

	sendProgress(c, 55, "Running the system design interview…")
	evaluation, err := h.gemini.EvaluateSystemDesign(c.Request.Context(), brief, diagramSummary, profile.Role, profile.Seniority)
	if err != nil {
		sendDesignError(c, "Could not evaluate the design. Try again.")
		return
	}

	title := strings.TrimSpace(request.Title)
	if title == "" {
		title = strings.TrimSpace(evaluation.Title)
	}
	if title == "" {
		title = "System design review"
	}

	elementsAsAny := make([]any, 0, len(request.Elements))
	for _, raw := range request.Elements {
		var probe designElement
		if err := json.Unmarshal(raw, &probe); err != nil || probe.IsDeleted {
			continue
		}
		var element any
		if err := json.Unmarshal(raw, &element); err == nil {
			elementsAsAny = append(elementsAsAny, element)
		}
	}

	saved := &models.SystemDesign{
		ID:                uuid.New(),
		UserID:            userID,
		Title:             title,
		Brief:             brief,
		Role:              profile.Role,
		Seniority:         profile.Seniority,
		Scene:             map[string]any{"elements": elementsAsAny},
		Verdict:           evaluation.Verdict,
		Score:             clampScore(evaluation.Score),
		Dimensions:        dimensionsToInt(evaluation.Dimensions),
		Summary:           evaluation.Summary,
		Covered:           evaluation.Covered,
		Gaps:              evaluation.Gaps,
		Feedback:          evaluation.Feedback,
		FollowUpQuestions: evaluation.FollowUpQuestions,
		NextSteps:         evaluation.NextSteps,
	}
	if err := h.designRepo.Create(saved); err != nil {
		sendDesignError(c, "Could not save the evaluation. Try again.")
		return
	}

	sendSSEEvent(c, "done", systemDesignResponse(*saved, true))
}

func (h *SystemDesignHandler) HandleListSystemDesigns(c *gin.Context) {
	userID, err := uuid.Parse(c.GetString("user_id"))
	if err != nil {
		utils.Unauthorized(c, "user not found in context")
		return
	}

	designs, err := h.designRepo.FindByUserID(userID.String())
	if err != nil {
		utils.InternalError(c, "failed to fetch system designs")
		return
	}
	if designs == nil {
		designs = []models.SystemDesign{}
	}

	items := make([]gin.H, 0, len(designs))
	for _, design := range designs {
		items = append(items, systemDesignResponse(design, false))
	}
	utils.Success(c, items)
}

func (h *SystemDesignHandler) HandleGetSystemDesign(c *gin.Context) {
	userID, err := uuid.Parse(c.GetString("user_id"))
	if err != nil {
		utils.Unauthorized(c, "user not found in context")
		return
	}
	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		utils.BadRequest(c, "invalid system design id")
		return
	}

	design, err := h.designRepo.FindByIDAndUserID(id.String(), userID.String())
	if err != nil {
		utils.InternalError(c, "failed to fetch system design")
		return
	}
	if design == nil {
		utils.Error(c, http.StatusNotFound, "system design not found")
		return
	}

	utils.Success(c, systemDesignResponse(*design, true))
}

func buildDiagramSummary(elements []designElement) string {
	byID := make(map[string]designElement, len(elements))
	textByContainer := make(map[string]string)
	for _, element := range elements {
		byID[element.ID] = element
		if element.Type == "text" && element.ContainerID != nil && strings.TrimSpace(element.Text) != "" {
			textByContainer[*element.ContainerID] = strings.TrimSpace(element.Text)
		}
	}

	labelFor := func(element designElement) string {
		if element.Type == "text" {
			return strings.TrimSpace(element.Text)
		}
		if label, ok := textByContainer[element.ID]; ok {
			return label
		}
		for _, bound := range element.BoundElements {
			if bound.Type != "text" {
				continue
			}
			if textElement, ok := byID[bound.ID]; ok && strings.TrimSpace(textElement.Text) != "" {
				return strings.TrimSpace(textElement.Text)
			}
		}
		return ""
	}

	shapes := make([]designElement, 0)
	shapeLabels := make(map[string]string)
	for _, element := range elements {
		switch element.Type {
		case "rectangle", "ellipse", "diamond", "frame":
			label := labelFor(element)
			if label == "" {
				label = "(unlabeled)"
			}
			shapes = append(shapes, element)
			shapeLabels[element.ID] = label
		}
	}

	nearestShape := func(x, y float64) string {
		bestID := ""
		bestDistance := 140.0
		for _, shape := range shapes {
			centerX := shape.X + shape.Width/2
			centerY := shape.Y + shape.Height/2
			distance := math.Hypot(centerX-x, centerY-y)
			if distance < bestDistance {
				bestDistance = distance
				bestID = shape.ID
			}
		}
		return bestID
	}

	var components strings.Builder
	for _, shape := range shapes {
		components.WriteString(fmt.Sprintf("- %s [%s]\n", shapeLabels[shape.ID], shape.Type))
	}

	var connections strings.Builder
	seenConnections := make(map[string]bool)
	for _, element := range elements {
		if element.Type != "arrow" && element.Type != "line" {
			continue
		}
		startID := ""
		endID := ""
		if element.StartBinding != nil {
			startID = element.StartBinding.ElementID
		}
		if element.EndBinding != nil {
			endID = element.EndBinding.ElementID
		}
		startX, startY := element.X, element.Y
		endX, endY := element.X, element.Y
		if len(element.Points) > 0 {
			first := element.Points[0]
			last := element.Points[len(element.Points)-1]
			if len(first) >= 2 {
				startX = element.X + first[0]
				startY = element.Y + first[1]
			}
			if len(last) >= 2 {
				endX = element.X + last[0]
				endY = element.Y + last[1]
			}
		}
		if startID == "" {
			startID = nearestShape(startX, startY)
		}
		if endID == "" {
			endID = nearestShape(endX, endY)
		}
		startLabel := shapeLabels[startID]
		endLabel := shapeLabels[endID]
		if startLabel == "" && endLabel == "" {
			continue
		}
		if startLabel == "" {
			startLabel = "(external)"
		}
		if endLabel == "" {
			endLabel = "(external)"
		}
		connector := "->"
		if element.Type == "line" {
			connector = "--"
		}
		line := fmt.Sprintf("- %s %s %s", startLabel, connector, endLabel)
		if label := labelFor(element); label != "" {
			line += fmt.Sprintf(" (%s)", label)
		}
		if !seenConnections[line] {
			seenConnections[line] = true
			connections.WriteString(line + "\n")
		}
	}

	var notes strings.Builder
	seenNotes := make(map[string]bool)
	for _, element := range elements {
		if element.Type != "text" || element.ContainerID != nil {
			continue
		}
		text := strings.TrimSpace(element.Text)
		if text == "" || seenNotes[text] {
			continue
		}
		seenNotes[text] = true
		notes.WriteString(fmt.Sprintf("- %s\n", text))
	}

	if components.Len() == 0 && connections.Len() == 0 && notes.Len() == 0 {
		return ""
	}

	var summary strings.Builder
	summary.WriteString("COMPONENTS\n")
	if components.Len() == 0 {
		summary.WriteString("- (none)\n")
	} else {
		summary.WriteString(components.String())
	}
	summary.WriteString("\nCONNECTIONS\n")
	if connections.Len() == 0 {
		summary.WriteString("- (none)\n")
	} else {
		summary.WriteString(connections.String())
	}
	if notes.Len() > 0 {
		summary.WriteString("\nNOTES\n")
		summary.WriteString(notes.String())
	}

	return truncateRunes(strings.TrimSpace(summary.String()), 16000)
}

func truncateRunes(value string, limit int) string {
	runes := []rune(value)
	if len(runes) <= limit {
		return value
	}
	return string(runes[:limit]) + "\n...[truncated]"
}

func startSSE(c *gin.Context) {
	c.Header("Content-Type", "text/event-stream")
	c.Header("Cache-Control", "no-cache")
	c.Header("Connection", "keep-alive")
	c.Writer.Header().Set("X-Accel-Buffering", "no")
	c.Writer.Header().Set("Transfer-Encoding", "chunked")
}

func sendDesignError(c *gin.Context, message string) {
	sendSSEEvent(c, "error", gin.H{"message": message})
}

func sendProgress(c *gin.Context, progress int, message string) {
	sendSSEEvent(c, "progress", gin.H{"progress": progress, "message": message})
}

func sendSSEEvent(c *gin.Context, eventType string, data interface{}) {
	jsonData, err := json.Marshal(data)
	if err != nil {
		return
	}
	fmt.Fprintf(c.Writer, "event: %s\ndata: %s\n\n", eventType, jsonData)
	c.Writer.Flush()
}

func clampScore(score float64) int {
	value := int(math.Round(score))
	if value < 0 {
		return 0
	}
	if value > 100 {
		return 100
	}
	return value
}

func dimensionsToInt(dimensions map[string]float64) map[string]int {
	result := make(map[string]int, len(dimensions))
	for key, value := range dimensions {
		result[key] = clampScore(value)
	}
	return result
}

func systemDesignResponse(design models.SystemDesign, includeScene bool) gin.H {
	response := gin.H{
		"id":                  design.ID.String(),
		"title":               design.Title,
		"brief":               design.Brief,
		"role":                design.Role,
		"seniority":           design.Seniority,
		"verdict":             design.Verdict,
		"score":               design.Score,
		"dimensions":          design.Dimensions,
		"summary":             design.Summary,
		"covered":             design.Covered,
		"gaps":                design.Gaps,
		"feedback":            design.Feedback,
		"follow_up_questions": design.FollowUpQuestions,
		"next_steps":          design.NextSteps,
		"created_at":          design.CreatedAt.Format(time.RFC3339),
	}
	if includeScene {
		response["scene"] = design.Scene
	}
	return response
}
