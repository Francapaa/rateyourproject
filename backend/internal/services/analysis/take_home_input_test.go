package services

import (
	"strings"
	"testing"
)

func TestReadTakeHomeTextFileAcceptsMarkdown(t *testing.T) {
	content, err := ReadTakeHomeTextFile(strings.NewReader("# Assignment\nBuild an API."), "assignment.md")
	if err != nil {
		t.Fatalf("expected markdown to be accepted, got %v", err)
	}
	if content != "# Assignment\nBuild an API." {
		t.Fatalf("unexpected content %q", content)
	}
}

func TestReadTakeHomeTextFileRejectsUnsupportedExtension(t *testing.T) {
	if _, err := ReadTakeHomeTextFile(strings.NewReader("hello"), "solution.pdf"); err == nil {
		t.Fatal("expected unsupported extension to be rejected")
	}
}

func TestReadTakeHomeTextFileRejectsEmptyContent(t *testing.T) {
	if _, err := ReadTakeHomeTextFile(strings.NewReader("   \n"), "solution.txt"); err == nil {
		t.Fatal("expected empty content to be rejected")
	}
}
