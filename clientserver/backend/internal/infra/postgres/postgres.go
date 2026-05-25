package postgres

import (
	"backend/internal/config"
	"backend/internal/domain"
	"backend/internal/repository"
	"fmt"

	pg "gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type issueRepository struct {
	db *gorm.DB
}

func NewIssueRepository() repository.IssueRepository {
	cfg := config.NewConfig()
	dbConnInfo := fmt.Sprintf("host=%s user=%s password=%s dbname=%s", cfg.DBContainerName, cfg.DBUser, cfg.DBPassword, cfg.DBName)

	db, err := gorm.Open(pg.Open(dbConnInfo), &gorm.Config{})
	if err != nil {
		panic("Error connecting to database")
	}
	tableExist := db.Migrator().HasTable("issues")
	if !tableExist {
		fmt.Println("Table not found, creating new 'Issues' table")
		CreateIssueTable(db)
	}

	return &issueRepository{db: db}
}

func CreateIssueTable(db *gorm.DB) error {
	err := db.Migrator().CreateTable(&domain.Issue{})
	if err != nil {
		panic("Error creating table")
	}
	return nil
}

// Create implements repository.IssueRepository.
func (i *issueRepository) Create(issue *domain.Issue) error {
	tx := i.db.Create(&issue)
	return tx.Error
}

// Delete implements repository.IssueRepository.
func (i *issueRepository) Delete(id int) error {
	tx := i.db.Delete(&domain.Issue{}, id)
	return tx.Error
}

// FindByID implements repository.IssueRepository.
func (i *issueRepository) FindByID(id int) (*domain.Issue, int, error) {
	issue := &domain.Issue{}
	tx := i.db.First(&issue, id)
	if tx.Error == nil {
		return issue, issue.IssueID, nil
	}
	return nil, 0, fmt.Errorf("no issue was found: %w", tx.Error)
}

// ReturnAllIssues implements repository.IssueRepository.
func (i *issueRepository) ReturnAllIssues() ([]domain.Issue, error) {
	issues := []domain.Issue{}
	tx := i.db.Find(&issues)
	if tx.Error != nil {
		return nil, tx.Error
	}
	return issues, nil
}

// Update implements repository.IssueRepository.
func (i *issueRepository) Update(issue *domain.Issue, id int) error {
	tx := i.db.Model(&domain.Issue{}).Where("issue_id = ?", id).Updates(issue)
	if tx.Error != nil {
		return tx.Error
	}
	if tx.RowsAffected == 0 {
		return fmt.Errorf("no issue was updated")
	}
	return nil
}
