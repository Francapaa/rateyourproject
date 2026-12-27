package services

import (
	"archive/zip"
	"os"
	"path/filepath"
	"testing"
)

func TestAnalyzeProjectArchives(t *testing.T) {
	for _, project := range []struct {
		name string
		path string
	}{
		{"hardware.zip", "hardware/main.sv"},
		{"owner/hardware", "hardware-HEAD/hardware/main.sv"},
	} {
		t.Run(project.name, func(t *testing.T) {
			path := filepath.Join(t.TempDir(), "project.zip")
			file, err := os.Create(path)
			if err != nil {
				t.Fatal(err)
			}
			writer := zip.NewWriter(file)
			entry, err := writer.Create(project.path)
			if err != nil {
				t.Fatal(err)
			}
			if _, err := entry.Write([]byte("module main;\nendmodule\n")); err != nil {
				t.Fatal(err)
			}
			if err := writer.Close(); err != nil {
				t.Fatal(err)
			}
			if err := file.Close(); err != nil {
				t.Fatal(err)
			}

			result := NewExtractorService().ExtractAndAnalyze(path, project.name, "", nil)
			if result.Filename != project.name || result.Summary == nil || result.Summary.CodeFiles != 1 {
				t.Fatalf("expected %q with one hardware source file, got %+v", project.name, result)
			}
		})
	}
}
