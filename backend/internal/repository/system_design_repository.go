package repository

import (
	"fmt"

	"github.com/franc/rateyourproject/internal/models"
	"gorm.io/gorm"
)

type SystemDesignRepository interface {
	Create(design *models.SystemDesign) error
	FindByUserID(userID string) ([]models.SystemDesign, error)
	FindByIDAndUserID(id, userID string) (*models.SystemDesign, error)
	CountByUserID(userID string) (int64, error)
}

type systemDesignRepository struct {
	db *gorm.DB
}

func NewSystemDesignRepository(db *gorm.DB) SystemDesignRepository {
	return &systemDesignRepository{db: db}
}

func (r *systemDesignRepository) Create(design *models.SystemDesign) error {
	return r.db.Create(design).Error
}

func (r *systemDesignRepository) FindByUserID(userID string) ([]models.SystemDesign, error) {
	var designs []models.SystemDesign
	err := r.db.
		Select("id, user_id, title, brief, role, seniority, verdict, score, dimensions, summary, covered, gaps, feedback, follow_up_questions, next_steps, created_at").
		Where("user_id = ?", userID).
		Order("created_at DESC").
		Find(&designs).Error
	if err != nil {
		return nil, fmt.Errorf("finding system designs for user %s: %w", userID, err)
	}
	return designs, nil
}

func (r *systemDesignRepository) FindByIDAndUserID(id, userID string) (*models.SystemDesign, error) {
	var design models.SystemDesign
	err := r.db.
		Where("id = ? AND user_id = ?", id, userID).
		First(&design).Error
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			return nil, nil
		}
		return nil, fmt.Errorf("finding system design %s: %w", id, err)
	}
	return &design, nil
}

func (r *systemDesignRepository) CountByUserID(userID string) (int64, error) {
	var count int64
	err := r.db.Model(&models.SystemDesign{}).Where("user_id = ?", userID).Count(&count).Error
	if err != nil {
		return 0, fmt.Errorf("counting system designs for user %s: %w", userID, err)
	}
	return count, nil
}
