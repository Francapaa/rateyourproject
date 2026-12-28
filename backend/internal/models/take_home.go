package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type TakeHome struct {
	ID                uuid.UUID      `json:"id" gorm:"type:uuid;primary_key"`
	UserID            uuid.UUID      `json:"user_id" gorm:"type:uuid;not null;index"`
	Title             string         `json:"title" gorm:"not null"`
	AssignmentName    string         `json:"assignment_name"`
	SolutionName      string         `json:"solution_name"`
	AssignmentText    string         `json:"-" gorm:"type:text"`
	SolutionText      string         `json:"-" gorm:"type:text"`
	Role              string         `json:"role"`
	Seniority         string         `json:"seniority"`
	Verdict           string         `json:"verdict"`
	Score             int            `json:"score"`
	Dimensions        map[string]int `json:"dimensions" gorm:"type:jsonb;serializer:json"`
	Summary           string         `json:"summary" gorm:"type:text"`
	Strengths         []string       `json:"strengths" gorm:"type:jsonb;serializer:json"`
	Gaps              []string       `json:"gaps" gorm:"type:jsonb;serializer:json"`
	Feedback          []FeedbackItem `json:"feedback" gorm:"type:jsonb;serializer:json"`
	FollowUpQuestions []string       `json:"follow_up_questions" gorm:"type:jsonb;serializer:json"`
	NextSteps         []string       `json:"next_steps" gorm:"type:jsonb;serializer:json"`
	CreatedAt         time.Time      `json:"created_at"`
}

func (t *TakeHome) BeforeCreate(tx *gorm.DB) error {
	if t.ID == uuid.Nil {
		t.ID = uuid.New()
	}
	return nil
}
