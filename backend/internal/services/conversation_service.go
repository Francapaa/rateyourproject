package services

import (
	"errors"
	"fmt"

	"github.com/franc/rateyourproject/internal/models"
	"github.com/franc/rateyourproject/internal/repository"
	"github.com/google/uuid"
)

const MaxProjectReviewsPerUser = 2

var ErrProjectReviewLimitReached = errors.New("project review limit reached")

type ConversationService struct {
	conversationRepo repository.ConversationRepository
	analysisRepo     repository.AnalysisRepository
}

func NewConversationService(conversationRepo repository.ConversationRepository, analysisRepo repository.AnalysisRepository) *ConversationService {
	return &ConversationService{
		conversationRepo: conversationRepo,
		analysisRepo:     analysisRepo,
	}
}

func (s *ConversationService) GetRecentConversations(userID string, limit int) ([]models.Conversation, error) {
	conversations, err := s.conversationRepo.FindByUserID(userID, limit)
	if err != nil {
		return nil, fmt.Errorf("getting recent conversations: %w", err)
	}
	return conversations, nil
}

func (s *ConversationService) CreateConversation(userID string) (*models.Conversation, error) {
	parsedUserID, err := uuid.Parse(userID)
	if err != nil {
		return nil, fmt.Errorf("invalid user id")
	}

	count, err := s.analysisRepo.CountByUserID(userID)
	if err != nil {
		return nil, fmt.Errorf("counting project reviews: %w", err)
	}
	if count >= MaxProjectReviewsPerUser {
		return nil, ErrProjectReviewLimitReached
	}

	openConversation, err := s.conversationRepo.FindOpenByUserID(userID)
	if err != nil {
		return nil, fmt.Errorf("finding open conversation: %w", err)
	}
	if openConversation != nil {
		return openConversation, nil
	}

	conversation := &models.Conversation{
		ID:     uuid.New(),
		UserID: parsedUserID,
		Title:  "Nueva conversación",
	}

	if err := s.conversationRepo.Create(conversation); err != nil {
		return nil, fmt.Errorf("creating conversation: %w", err)
	}

	return conversation, nil
}
