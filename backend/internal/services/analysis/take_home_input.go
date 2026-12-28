package services

import (
	"errors"
	"io"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"unicode/utf8"
)

const MaxTakeHomeTextBytes = 256 << 10

func ReadTakeHomeTextFile(reader io.Reader, filename string) (string, error) {
	ext := strings.ToLower(filepath.Ext(filename))
	if ext != ".md" && ext != ".markdown" && ext != ".txt" {
		return "", errors.New("Upload a Markdown (.md) or text (.txt) file")
	}

	data, err := io.ReadAll(io.LimitReader(reader, MaxTakeHomeTextBytes+1))
	if err != nil {
		return "", errors.New("Could not read the uploaded file")
	}
	if len(data) > MaxTakeHomeTextBytes {
		return "", errors.New("Text files must be 256 KB or smaller")
	}
	if !utf8.Valid(data) || strings.ContainsRune(string(data), '\x00') {
		return "", errors.New("The uploaded file must be valid UTF-8 text")
	}

	content := strings.TrimSpace(string(data))
	if content == "" {
		return "", errors.New("The uploaded file is empty")
	}
	return content, nil
}

func BuildArchiveTextSnapshot(zipPath string) (string, error) {
	tempDir, err := os.MkdirTemp("", "take-home-*")
	if err != nil {
		return "", errors.New("Could not prepare the solution archive")
	}
	defer os.RemoveAll(tempDir)

	if err := unzip(zipPath, tempDir); err != nil {
		return "", errors.New("The archive could not be read")
	}

	paths := make([]string, 0)
	err = filepath.Walk(tempDir, func(path string, info os.FileInfo, walkErr error) error {
		if walkErr != nil {
			return nil
		}
		if info.IsDir() {
			if ignoredDirs[info.Name()] {
				return filepath.SkipDir
			}
			return nil
		}
		relPath, relErr := filepath.Rel(tempDir, path)
		if relErr != nil {
			return nil
		}
		ext := strings.ToLower(filepath.Ext(relPath))
		if !codeExtensions[ext] && !includeExtensions[ext] {
			return nil
		}
		for _, pattern := range ignoredPatterns {
			if matchPattern(info.Name(), pattern) {
				return nil
			}
		}
		paths = append(paths, relPath)
		return nil
	})
	if err != nil {
		return "", errors.New("The archive could not be read")
	}
	if len(paths) == 0 {
		return "", errors.New("The archive contains no supported project files")
	}

	sort.Strings(paths)
	var builder strings.Builder
	for _, relPath := range paths {
		if builder.Len() >= maxSolutionChars {
			builder.WriteString("\n...[snapshot truncated]\n")
			break
		}
		data, readErr := os.ReadFile(filepath.Join(tempDir, relPath))
		if readErr != nil || !utf8.Valid(data) {
			continue
		}
		content := strings.TrimSpace(string(data))
		if content == "" {
			continue
		}
		remaining := maxSolutionChars - builder.Len()
		if remaining <= 0 {
			break
		}
		builder.WriteString("\n--- FILE: ")
		builder.WriteString(filepath.ToSlash(relPath))
		builder.WriteString(" ---\n")
		builder.WriteString(truncateText(content, remaining))
		builder.WriteString("\n")
	}

	snapshot := strings.TrimSpace(builder.String())
	if snapshot == "" {
		return "", errors.New("The archive contains no readable text files")
	}
	return snapshot, nil
}
