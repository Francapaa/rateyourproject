package repository

import (
	"fmt"

	"github.com/franc/rateyourproject/internal/models"
	"gorm.io/gorm"
)

type TakeHomeRepository interface {
	Create(takeHome *models.TakeHome) error
	FindByUserID(userID string) ([]models.TakeHome, error)
	FindByIDAndUserID(id, userID string) (*models.TakeHome, error)
	CountByUserID(userID string) (int64, error)
}

type takeHomeRepository struct {
	db *gorm.DB
}

func NewTakeHomeRepository(db *gorm.DB) TakeHomeRepository {
	return &takeHomeRepository{db: db}
}

func (r *takeHomeRepository) Create(takeHome *models.TakeHome) error {
	return r.db.Create(takeHome).Error
}

func (r *takeHomeRepository) FindByUserID(userID string) ([]models.TakeHome, error) {
	var takeHomes []models.TakeHome
	err := r.db.
		Select("id, user_id, title, assignment_name, solution_name, role, seniority, verdict, score, dimensions, summary, strengths, gaps, feedback, follow_up_questions, next_steps, created_at").
		Where("user_id = ?", userID).
		Order("created_at DESC").
		Find(&takeHomes).Error
	if err != nil {
		return nil, fmt.Errorf("finding take-homes for user %s: %w", userID, err)
	}
	return takeHomes, nil
}

func (r *takeHomeRepository) FindByIDAndUserID(id, userID string) (*models.TakeHome, error) {
	var takeHome models.TakeHome
	err := r.db.
		Select("id, user_id, title, assignment_name, solution_name, role, seniority, verdict, score, dimensions, summary, strengths, gaps, feedback, follow_up_questions, next_steps, created_at").
		Where("id = ? AND user_id = ?", id, userID).
		First(&takeHome).Error
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			return nil, nil
		}
		return nil, fmt.Errorf("finding take-home %s: %w", id, err)
	}
	return &takeHome, nil
}

func (r *takeHomeRepository) CountByUserID(userID string) (int64, error) {
	var count int64
	err := r.db.Model(&models.TakeHome{}).Where("user_id = ?", userID).Count(&count).Error
	if err != nil {
		return 0, fmt.Errorf("counting take-homes for user %s: %w", userID, err)
	}
	return count, nil
}
