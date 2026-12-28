package repository

import (
	"fmt"

	"github.com/franc/rateyourproject/internal/models"
	"gorm.io/gorm"
)

type AnalysisRepository interface {
	Create(analysis *models.Analysis) error
	FindByUserID(userID string) ([]models.Analysis, error)
	FindByConversationID(conversationID string) ([]models.Analysis, error)
	FindByID(id string) (*models.Analysis, error)
	CountByUserID(userID string) (int64, error)
}

type analysisRepository struct {
	db *gorm.DB
}

func NewAnalysisRepository(db *gorm.DB) AnalysisRepository {
	return &analysisRepository{db: db}
}

func (r *analysisRepository) Create(analysis *models.Analysis) error {
	return r.db.Create(analysis).Error
}

func (r *analysisRepository) FindByUserID(userID string) ([]models.Analysis, error) {
	var analyses []models.Analysis
	err := r.db.
		Model(&models.Analysis{}).
		Select("analyses.id, analyses.conversation_id, analyses.title, analyses.project_name, analyses.dimensions, analyses.improvements, analyses.created_at").
		Joins("JOIN conversations ON conversations.id = analyses.conversation_id").
		Where("conversations.user_id = ?", userID).
		Order("analyses.created_at DESC").
		Find(&analyses).Error
	if err != nil {
		return nil, fmt.Errorf("finding analyses for user %s: %w", userID, err)
	}
	return analyses, nil
}

func (r *analysisRepository) CountByUserID(userID string) (int64, error) {
	var count int64
	err := r.db.
		Model(&models.Analysis{}).
		Joins("JOIN conversations ON conversations.id = analyses.conversation_id").
		Where("conversations.user_id = ?", userID).
		Count(&count).Error
	if err != nil {
		return 0, fmt.Errorf("counting analyses for user %s: %w", userID, err)
	}
	return count, nil
}

func (r *analysisRepository) FindByConversationID(conversationID string) ([]models.Analysis, error) {
	var analyses []models.Analysis
	err := r.db.Where("conversation_id = ?", conversationID).Order("created_at DESC").Find(&analyses).Error
	if err != nil {
		return nil, fmt.Errorf("finding analyses for conversation %s: %w", conversationID, err)
	}
	return analyses, nil
}

func (r *analysisRepository) FindByID(id string) (*models.Analysis, error) {
	var analysis models.Analysis
	err := r.db.Where("id = ?", id).First(&analysis).Error
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			return nil, nil
		}
		return nil, fmt.Errorf("finding analysis %s: %w", id, err)
	}
	return &analysis, nil
}