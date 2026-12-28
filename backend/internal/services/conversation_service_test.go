package services

import (
	"errors"
	"testing"

	"github.com/franc/rateyourproject/internal/models"
	"github.com/google/uuid"
)

type stubConversationRepo struct {
	open      *models.Conversation
	created   *models.Conversation
	findErr   error
	createErr error
}

func (s *stubConversationRepo) FindByUserID(string, int) ([]models.Conversation, error) {
	return nil, nil
}
func (s *stubConversationRepo) FindByID(string) (*models.Conversation, error) { return nil, nil }
func (s *stubConversationRepo) FindOpenByUserID(string) (*models.Conversation, error) {
	return s.open, s.findErr
}
func (s *stubConversationRepo) CountByUserID(string) (int64, error) { return 0, nil }
func (s *stubConversationRepo) Create(conversation *models.Conversation) error {
	s.created = conversation
	return s.createErr
}
func (s *stubConversationRepo) Update(*models.Conversation) error { return nil }
func (s *stubConversationRepo) Delete(string) error              { return nil }

type stubAnalysisRepo struct {
	count    int64
	countErr error
}

func (s *stubAnalysisRepo) Create(*models.Analysis) error { return nil }
func (s *stubAnalysisRepo) FindByUserID(string) ([]models.Analysis, error) {
	return nil, nil
}
func (s *stubAnalysisRepo) FindByConversationID(string) ([]models.Analysis, error) {
	return nil, nil
}
func (s *stubAnalysisRepo) FindByID(string) (*models.Analysis, error) { return nil, nil }
func (s *stubAnalysisRepo) CountByUserID(string) (int64, error) {
	return s.count, s.countErr
}

func TestCreateConversationReusesOpenConversation(t *testing.T) {
	userID := uuid.New()
	open := &models.Conversation{ID: uuid.New(), UserID: userID, Title: "Nueva conversación"}
	conversations := &stubConversationRepo{open: open}
	service := NewConversationService(conversations, &stubAnalysisRepo{count: 0})

	got, err := service.CreateConversation(userID.String())
	if err != nil {
		t.Fatalf("CreateConversation returned error: %v", err)
	}
	if got.ID != open.ID {
		t.Fatalf("expected reused conversation %s, got %s", open.ID, got.ID)
	}
	if conversations.created != nil {
		t.Fatal("expected no new conversation to be created")
	}
}

func TestCreateConversationCreatesWhenNoneAreOpen(t *testing.T) {
	userID := uuid.New()
	conversations := &stubConversationRepo{}
	service := NewConversationService(conversations, &stubAnalysisRepo{count: 1})

	got, err := service.CreateConversation(userID.String())
	if err != nil {
		t.Fatalf("CreateConversation returned error: %v", err)
	}
	if conversations.created == nil {
		t.Fatal("expected a new conversation to be created")
	}
	if got.UserID != userID {
		t.Fatalf("expected user %s, got %s", userID, got.UserID)
	}
}

func TestCreateConversationRejectsCompletedReviewLimit(t *testing.T) {
	service := NewConversationService(&stubConversationRepo{}, &stubAnalysisRepo{count: 2})

	_, err := service.CreateConversation(uuid.NewString())
	if !errors.Is(err, ErrProjectReviewLimitReached) {
		t.Fatalf("expected limit error, got %v", err)
	}
}

func TestCreateConversationAllowsRetryAfterAbandonedConversations(t *testing.T) {
	userID := uuid.New()
	open := &models.Conversation{ID: uuid.New(), UserID: userID}
	service := NewConversationService(&stubConversationRepo{open: open}, &stubAnalysisRepo{count: 0})

	got, err := service.CreateConversation(userID.String())
	if err != nil {
		t.Fatalf("CreateConversation returned error: %v", err)
	}
	if got.ID != open.ID {
		t.Fatalf("expected abandoned conversation to be reused")
	}
}
