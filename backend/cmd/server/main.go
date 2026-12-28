package main

import (
	"fmt"
	"log"
	"time"

	"github.com/franc/rateyourproject/internal/config"
	"github.com/franc/rateyourproject/internal/handlers/analysis"
	"github.com/franc/rateyourproject/internal/handlers/auth"
	"github.com/franc/rateyourproject/internal/handlers/conversation"
	"github.com/franc/rateyourproject/internal/handlers/systemdesign"
	"github.com/franc/rateyourproject/internal/handlers/takehome"
	"github.com/franc/rateyourproject/internal/middleware"
	"github.com/franc/rateyourproject/internal/repository"
	services "github.com/franc/rateyourproject/internal/services"
	extractor "github.com/franc/rateyourproject/internal/services/analysis"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func main() {
	cfg := config.Load()

	gin.SetMode(gin.ReleaseMode)

	db, err := gorm.Open(postgres.New(postgres.Config{
		DSN:                  cfg.DatabaseURL,
		PreferSimpleProtocol: true,
	}), &gorm.Config{})

	if err != nil {
		log.Fatal("FAILED TO CONNECT WITH DATABASE:", err)
	}
	fmt.Println("TODO CORRECTO")
	//if err := db.AutoMigrate(&models.User{}, &models.Conversation{}); err != nil {
	//	log.Fatalf("failed to migrate database: %v", err)
	//}

	analysisLimiter := middleware.NewRateLimiter(6, time.Hour)
	takeHomeLimiter := middleware.NewRateLimiter(6, time.Hour)
	designLimiter := middleware.NewRateLimiter(6, time.Hour)
	authLimiter := middleware.NewRateLimiter(10, time.Minute)
	apiLimiter := middleware.NewRateLimiter(30, time.Minute)

	userRepo := repository.NewUserRepository(db)
	authService := services.NewAuthService(cfg, userRepo)
	authHandler := auth.NewAuthHandler(authService, cfg)

	conversationRepo := repository.NewConversationRepository(db)
	analysisRepo := repository.NewAnalysisRepository(db)
	conversationService := services.NewConversationService(conversationRepo, analysisRepo)
	conversationHandler := conversation.NewConversationHandler(conversationService)

	extractorService := extractor.NewExtractorService()
	contextBuilderService := extractor.NewContextBuilderService(userRepo)
	geminiService := extractor.NewGeminiService(cfg)
	analysisHandler := analysis.NewAnalysisHandler(extractorService, contextBuilderService, geminiService, analysisRepo, conversationRepo)

	takeHomeRepo := repository.NewTakeHomeRepository(db)
	takeHomeHandler := takehome.NewTakeHomeHandler(geminiService, contextBuilderService, takeHomeRepo)

	systemDesignRepo := repository.NewSystemDesignRepository(db)
	systemDesignHandler := systemdesign.NewSystemDesignHandler(geminiService, contextBuilderService, systemDesignRepo)

	r := gin.Default()
	r.Use(corsMiddleware(cfg))
	setupRoutes(r, cfg, authHandler, conversationHandler, analysisHandler, takeHomeHandler, systemDesignHandler, analysisLimiter, takeHomeLimiter, designLimiter, authLimiter, apiLimiter)

	log.Printf("server starting on :%s", cfg.Port)
	if err := r.Run(":" + cfg.Port); err != nil {
		log.Fatalf("failed to start server: %v", err)
	}
}
