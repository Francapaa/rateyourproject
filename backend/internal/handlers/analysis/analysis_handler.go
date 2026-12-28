package analysis

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/franc/rateyourproject/internal/models"
	"github.com/franc/rateyourproject/internal/repository"
	"github.com/franc/rateyourproject/internal/services"
	analysisservices "github.com/franc/rateyourproject/internal/services/analysis"
	"github.com/franc/rateyourproject/internal/utils"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

const multipartOverhead = 1 << 20

type AnalysisHandler struct {
	extractor        *analysisservices.ExtractorService
	contextBuilder   *analysisservices.ContextBuilderService
	gemini           *analysisservices.GeminiService
	analysisRepo     repository.AnalysisRepository
	conversationRepo repository.ConversationRepository
}

func NewAnalysisHandler(
	extractor *analysisservices.ExtractorService,
	contextBuilder *analysisservices.ContextBuilderService,
	gemini *analysisservices.GeminiService,
	analysisRepo repository.AnalysisRepository,
	conversationRepo repository.ConversationRepository,
) *AnalysisHandler {
	return &AnalysisHandler{
		extractor:        extractor,
		contextBuilder:   contextBuilder,
		gemini:           gemini,
		analysisRepo:     analysisRepo,
		conversationRepo: conversationRepo,
	}
}

func (h *AnalysisHandler) HandleCreateAnalysis(c *gin.Context) {
	c.Header("Content-Type", "text/event-stream")
	c.Header("Cache-Control", "no-cache")
	c.Header("Connection", "keep-alive")
	c.Writer.Header().Set("X-Accel-Buffering", "no")
	c.Writer.Header().Set("Transfer-Encoding", "chunked")

	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, analysisservices.MaxArchiveBytes+multipartOverhead)
	if err := c.Request.ParseMultipartForm(multipartOverhead); err != nil {
		sendAnalysisError(c, "Could not read the submission. ZIP files must be 100 MB or smaller.")
		return
	}
	defer c.Request.MultipartForm.RemoveAll()

	conversationID, err := uuid.Parse(c.PostForm("conversation_id"))
	if err != nil {
		sendAnalysisError(c, "Invalid conversation")
		return
	}
	userID := c.GetString("user_id")
	if status := h.checkConversationOwner(conversationID, userID); status != http.StatusOK {
		sendAnalysisError(c, "Could not access this conversation")
		return
	}

	existingAnalyses, err := h.analysisRepo.FindByConversationID(conversationID.String())
	if err != nil {
		sendAnalysisError(c, "Could not prepare the evaluation")
		return
	}
	if len(existingAnalyses) > 0 {
		sendAnalysisError(c, "This conversation already has a complete analysis")
		return
	}

	reviewCount, err := h.analysisRepo.CountByUserID(userID)
	if err != nil {
		sendAnalysisError(c, "Could not prepare the evaluation")
		return
	}
	if reviewCount >= services.MaxProjectReviewsPerUser {
		sendAnalysisError(c, "You have reached the limit of 2 project reviews.")
		return
	}

	archive, err := os.CreateTemp("", "analysis-*.zip")
	if err != nil {
		sendAnalysisError(c, "Could not prepare the project archive")
		return
	}
	defer os.Remove(archive.Name())
	filename, err := saveProjectArchive(c, archive)
	closeErr := archive.Close()
	if err != nil {
		sendAnalysisError(c, err.Error())
		return
	}
	if closeErr != nil {
		sendAnalysisError(c, "Could not save the project archive")
		return
	}

	var extractionFailed bool
	result := h.extractor.ExtractAndAnalyze(archive.Name(), filename, userID, func(event analysisservices.ProgressEvent) {
		switch event.Type {
		case "progress":
			sendProgress(c, event.Progress, event.Message)
		case "error":
			extractionFailed = true
		}
	})
	if extractionFailed || result.Summary == nil || result.Summary.TotalFiles == 0 {
		sendAnalysisError(c, "The archive could not be read or contains no supported project files.")
		return
	}
	if c.Request.Context().Err() != nil {
		return
	}

	sendProgress(c, 91, "Preparing project context…")
	analysisContext, err := h.contextBuilder.BuildAnalysisContext(userID, result)
	if err != nil {
		sendAnalysisError(c, "Could not prepare the evaluation")
		return
	}

	sendProgress(c, 95, "Evaluating your project…")
	evaluation, err := h.gemini.Evaluate(c.Request.Context(), analysisContext)
	if err != nil {
		sendAnalysisError(c, "Could not evaluate the project. Try again.")
		return
	}

	saved := &models.Analysis{
		ID:             uuid.New(),
		ConversationID: conversationID,
		Title:          evaluation.Title,
		ProjectName:    filename,
		Dimensions:     floatMapToInt(evaluation.Dimensions),
		Improvements:   evaluation.Improvements,
	}
	if err := h.analysisRepo.Create(saved); err != nil {
		sendAnalysisError(c, "Could not save the evaluation. Try again.")
		return
	}
	h.updateConversationTitle(conversationID, saved.Title)
	sendSSEEvent(c, "done", analysisResponse(*saved))
}

func saveProjectArchive(c *gin.Context, destination io.Writer) (string, error) {
	githubURL := strings.TrimSpace(c.PostForm("github_url"))
	hasUpload := len(c.Request.MultipartForm.File["project"]) > 0
	if (githubURL != "") == hasUpload {
		return "", errors.New("Choose one source; a ZIP file or a public GitHub repository")
	}
	if githubURL != "" {
		archiveURL, projectName, err := analysisservices.GitHubArchive(githubURL)
		if err != nil {
			return "", err
		}
		sendProgress(c, 0, "Downloading the default branch from GitHub…")
		return projectName, analysisservices.DownloadGitHubArchive(c.Request.Context(), archiveURL, destination)
	}

	file, header, err := c.Request.FormFile("project")
	if err != nil {
		return "", errors.New("Could not open the ZIP file")
	}
	defer file.Close()
	if header.Size > analysisservices.MaxArchiveBytes || !strings.EqualFold(filepath.Ext(header.Filename), ".zip") {
		return "", errors.New("Choose a ZIP file up to 100 MB")
	}
	if _, err := io.Copy(destination, file); err != nil {
		return "", errors.New("Could not save the ZIP file")
	}
	return header.Filename, nil
}

func (h *AnalysisHandler) updateConversationTitle(conversationID uuid.UUID, title string) {
	if strings.TrimSpace(title) == "" {
		return
	}
	conversation, err := h.conversationRepo.FindByID(conversationID.String())
	if err != nil || conversation == nil {
		return
	}
	conversation.Title = title
	_ = h.conversationRepo.Update(conversation)
}

func (h *AnalysisHandler) checkConversationOwner(id uuid.UUID, userID string) int {
	conversation, err := h.conversationRepo.FindByID(id.String())
	if err != nil {
		return http.StatusInternalServerError
	}
	if conversation == nil || conversation.UserID.String() != userID {
		return http.StatusNotFound
	}
	return http.StatusOK
}

func sendAnalysisError(c *gin.Context, message string) {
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

func floatMapToInt(m map[string]float64) map[string]int {
	result := make(map[string]int)
	for k, v := range m {
		result[k] = int(v)
	}
	return result
}

func (h *AnalysisHandler) HandleListAnalyses(c *gin.Context) {
	userID := c.GetString("user_id")
	analyses, err := h.analysisRepo.FindByUserID(userID)
	if err != nil {
		utils.InternalError(c, "failed to fetch analyses")
		return
	}
	if analyses == nil {
		analyses = []models.Analysis{}
	}

	items := make([]gin.H, 0, len(analyses))
	for _, analysis := range analyses {
		items = append(items, analysisResponse(analysis))
	}
	utils.Success(c, items)
}

func (h *AnalysisHandler) HandleGetLatestAnalysis(c *gin.Context) {
	conversationIDStr := c.Param("conversationId")
	conversationID, err := uuid.Parse(conversationIDStr)
	if err != nil {
		utils.BadRequest(c, "invalid conversation id")
		return
	}

	switch h.checkConversationOwner(conversationID, c.GetString("user_id")) {
	case http.StatusNotFound:
		utils.Error(c, http.StatusNotFound, "conversation not found")
		return
	case http.StatusInternalServerError:
		utils.InternalError(c, "failed to fetch conversation")
		return
	}

	analyses, err := h.analysisRepo.FindByConversationID(conversationID.String())
	if err != nil {
		utils.InternalError(c, "failed to fetch analysis")
		return
	}

	if len(analyses) == 0 {
		utils.Success(c, nil)
		return
	}

	utils.Success(c, analysisResponse(analyses[0]))
}

func analysisResponse(result models.Analysis) gin.H {
	return gin.H{
		"id":              result.ID.String(),
		"conversation_id": result.ConversationID.String(),
		"filename":        result.ProjectName,
		"title":           result.Title,
		"dimensions":      result.Dimensions,
		"improvements":    result.Improvements,
		"created_at":      result.CreatedAt.Format(time.RFC3339),
	}
}
