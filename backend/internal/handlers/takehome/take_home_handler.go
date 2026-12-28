package takehome

import (
	"encoding/json"
	"fmt"
	"io"
	"math"
	"net/http"
	"os"
	"path/filepath"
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
	maxTakeHomesPerUser = 2
	multipartOverhead   = 1 << 20
)

type TakeHomeHandler struct {
	gemini         *analysisservices.GeminiService
	contextBuilder *analysisservices.ContextBuilderService
	takeHomeRepo   repository.TakeHomeRepository
}

func NewTakeHomeHandler(
	gemini *analysisservices.GeminiService,
	contextBuilder *analysisservices.ContextBuilderService,
	takeHomeRepo repository.TakeHomeRepository,
) *TakeHomeHandler {
	return &TakeHomeHandler{
		gemini:         gemini,
		contextBuilder: contextBuilder,
		takeHomeRepo:   takeHomeRepo,
	}
}

func (h *TakeHomeHandler) HandleCreateTakeHome(c *gin.Context) {
	startSSE(c)

	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, analysisservices.MaxArchiveBytes+multipartOverhead)
	if err := c.Request.ParseMultipartForm(multipartOverhead); err != nil {
		sendTakeHomeError(c, "Could not read the submission. Files must be within the upload limits.")
		return
	}
	defer c.Request.MultipartForm.RemoveAll()

	userID, err := uuid.Parse(c.GetString("user_id"))
	if err != nil {
		sendTakeHomeError(c, "Could not identify your account")
		return
	}

	count, err := h.takeHomeRepo.CountByUserID(userID.String())
	if err != nil {
		sendTakeHomeError(c, "Could not prepare the evaluation")
		return
	}
	if count >= maxTakeHomesPerUser {
		sendTakeHomeError(c, "You have reached the limit of 2 take-home evaluations.")
		return
	}

	assignmentFiles := c.Request.MultipartForm.File["assignment"]
	if len(assignmentFiles) != 1 {
		sendTakeHomeError(c, "Upload the take-home assignment as a .md or .txt file.")
		return
	}
	assignmentFile, err := assignmentFiles[0].Open()
	if err != nil {
		sendTakeHomeError(c, "Could not open the assignment file")
		return
	}
	assignmentText, readErr := analysisservices.ReadTakeHomeTextFile(assignmentFile, assignmentFiles[0].Filename)
	assignmentFile.Close()
	if readErr != nil {
		sendTakeHomeError(c, readErr.Error())
		return
	}
	assignmentName := assignmentFiles[0].Filename

	sendProgress(c, 20, "Preparing the candidate solution…")
	solutionText, solutionName, err := readSolutionSource(c)
	if err != nil {
		sendTakeHomeError(c, err.Error())
		return
	}
	if c.Request.Context().Err() != nil {
		return
	}

	profile, err := h.contextBuilder.ResolveUserProfile(userID.String())
	if err != nil {
		sendTakeHomeError(c, "Could not prepare the evaluation")
		return
	}

	sendProgress(c, 50, "Reviewing the solution like a tech lead…")
	evaluation, err := h.gemini.EvaluateTakeHome(c.Request.Context(), assignmentText, solutionText, profile.Role, profile.Seniority)
	if err != nil {
		sendTakeHomeError(c, "Could not evaluate the take-home. Try again.")
		return
	}

	title := strings.TrimSpace(c.PostForm("title"))
	if title == "" {
		title = strings.TrimSpace(evaluation.Title)
	}
	if title == "" {
		title = strings.TrimSuffix(assignmentName, filepath.Ext(assignmentName))
	}

	saved := &models.TakeHome{
		ID:                uuid.New(),
		UserID:            userID,
		Title:             title,
		AssignmentName:    assignmentName,
		SolutionName:      solutionName,
		AssignmentText:    assignmentText,
		SolutionText:      solutionText,
		Role:              profile.Role,
		Seniority:         profile.Seniority,
		Verdict:           evaluation.Verdict,
		Score:             clampScore(evaluation.Score),
		Dimensions:        dimensionsToInt(evaluation.Dimensions),
		Summary:           evaluation.Summary,
		Strengths:         evaluation.Strengths,
		Gaps:              evaluation.Gaps,
		Feedback:          evaluation.Feedback,
		FollowUpQuestions: evaluation.FollowUpQuestions,
		NextSteps:         evaluation.NextSteps,
	}
	if err := h.takeHomeRepo.Create(saved); err != nil {
		sendTakeHomeError(c, "Could not save the evaluation. Try again.")
		return
	}

	sendSSEEvent(c, "done", takeHomeResponse(*saved))
}

func readSolutionSource(c *gin.Context) (string, string, error) {
	githubURL := strings.TrimSpace(c.PostForm("github_url"))
	solutionFiles := c.Request.MultipartForm.File["solution_file"]
	hasFile := len(solutionFiles) > 0
	if (githubURL != "") == hasFile {
		return "", "", fmt.Errorf("Choose one solution source: a file or a public GitHub repository")
	}

	if githubURL != "" {
		archiveURL, projectName, err := analysisservices.GitHubArchive(githubURL)
		if err != nil {
			return "", "", err
		}
		archive, err := os.CreateTemp("", "takehome-*.zip")
		if err != nil {
			return "", "", fmt.Errorf("Could not prepare the solution archive")
		}
		defer os.Remove(archive.Name())
		sendProgress(c, 25, "Downloading the solution from GitHub…")
		downloadErr := analysisservices.DownloadGitHubArchive(c.Request.Context(), archiveURL, archive)
		closeErr := archive.Close()
		if downloadErr != nil {
			return "", "", downloadErr
		}
		if closeErr != nil {
			return "", "", fmt.Errorf("Could not save the solution archive")
		}
		sendProgress(c, 38, "Reading the solution files…")
		snapshot, err := analysisservices.BuildArchiveTextSnapshot(archive.Name())
		if err != nil {
			return "", "", err
		}
		return snapshot, projectName, nil
	}

	if len(solutionFiles) != 1 {
		return "", "", fmt.Errorf("Upload one solution file")
	}
	header := solutionFiles[0]
	file, err := header.Open()
	if err != nil {
		return "", "", fmt.Errorf("Could not open the solution file")
	}
	defer file.Close()

	if strings.EqualFold(filepath.Ext(header.Filename), ".zip") {
		if header.Size > analysisservices.MaxArchiveBytes {
			return "", "", fmt.Errorf("The ZIP file must be 100 MB or smaller")
		}
		archive, err := os.CreateTemp("", "takehome-*.zip")
		if err != nil {
			return "", "", fmt.Errorf("Could not prepare the solution archive")
		}
		defer os.Remove(archive.Name())
		written, copyErr := io.Copy(archive, io.LimitReader(file, analysisservices.MaxArchiveBytes+1))
		closeErr := archive.Close()
		if copyErr != nil {
			return "", "", fmt.Errorf("Could not save the solution archive")
		}
		if written > analysisservices.MaxArchiveBytes {
			return "", "", fmt.Errorf("The ZIP file must be 100 MB or smaller")
		}
		if closeErr != nil {
			return "", "", fmt.Errorf("Could not save the solution archive")
		}
		sendProgress(c, 38, "Reading the solution files…")
		snapshot, err := analysisservices.BuildArchiveTextSnapshot(archive.Name())
		if err != nil {
			return "", "", err
		}
		return snapshot, header.Filename, nil
	}

	text, err := analysisservices.ReadTakeHomeTextFile(file, header.Filename)
	if err != nil {
		return "", "", err
	}
	return text, header.Filename, nil
}

func (h *TakeHomeHandler) HandleListTakeHomes(c *gin.Context) {
	userID, err := uuid.Parse(c.GetString("user_id"))
	if err != nil {
		utils.Unauthorized(c, "user not found in context")
		return
	}

	takeHomes, err := h.takeHomeRepo.FindByUserID(userID.String())
	if err != nil {
		utils.InternalError(c, "failed to fetch take-homes")
		return
	}
	if takeHomes == nil {
		takeHomes = []models.TakeHome{}
	}

	items := make([]gin.H, 0, len(takeHomes))
	for _, takeHome := range takeHomes {
		items = append(items, takeHomeResponse(takeHome))
	}
	utils.Success(c, items)
}

func (h *TakeHomeHandler) HandleGetTakeHome(c *gin.Context) {
	userID, err := uuid.Parse(c.GetString("user_id"))
	if err != nil {
		utils.Unauthorized(c, "user not found in context")
		return
	}
	id, err := uuid.Parse(c.Param("id"))
	if err != nil {
		utils.BadRequest(c, "invalid take-home id")
		return
	}

	takeHome, err := h.takeHomeRepo.FindByIDAndUserID(id.String(), userID.String())
	if err != nil {
		utils.InternalError(c, "failed to fetch take-home")
		return
	}
	if takeHome == nil {
		utils.Error(c, http.StatusNotFound, "take-home not found")
		return
	}

	utils.Success(c, takeHomeResponse(*takeHome))
}

func startSSE(c *gin.Context) {
	c.Header("Content-Type", "text/event-stream")
	c.Header("Cache-Control", "no-cache")
	c.Header("Connection", "keep-alive")
	c.Writer.Header().Set("X-Accel-Buffering", "no")
	c.Writer.Header().Set("Transfer-Encoding", "chunked")
}

func sendTakeHomeError(c *gin.Context, message string) {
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

func takeHomeResponse(takeHome models.TakeHome) gin.H {
	return gin.H{
		"id":                  takeHome.ID.String(),
		"title":               takeHome.Title,
		"assignment_name":     takeHome.AssignmentName,
		"solution_name":       takeHome.SolutionName,
		"role":                takeHome.Role,
		"seniority":           takeHome.Seniority,
		"verdict":             takeHome.Verdict,
		"score":               takeHome.Score,
		"dimensions":          takeHome.Dimensions,
		"summary":             takeHome.Summary,
		"strengths":           takeHome.Strengths,
		"gaps":                takeHome.Gaps,
		"feedback":            takeHome.Feedback,
		"follow_up_questions": takeHome.FollowUpQuestions,
		"next_steps":          takeHome.NextSteps,
		"created_at":          takeHome.CreatedAt.Format(time.RFC3339),
	}
}
