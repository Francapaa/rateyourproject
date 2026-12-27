package services

import (
	"context"
	"errors"
	"io"
	"net/http"
	"regexp"
	"strings"
	"time"
)

const MaxArchiveBytes = 100 << 20

var githubRepositoryURL = regexp.MustCompile(`^https://github\.com/([a-zA-Z0-9][a-zA-Z0-9-]{0,38})/([a-zA-Z0-9_.-]{1,100})/?$`)

// GitHubArchive resolves repository-root URLs to the default branch on GitHub's archive host.
func GitHubArchive(rawURL string) (archiveURL, name string, err error) {
	match := githubRepositoryURL.FindStringSubmatch(strings.TrimSpace(rawURL))
	if match != nil {
		repo := strings.TrimSuffix(match[2], ".git")
		if repo != "" && repo != "." && repo != ".." {
			return "https://codeload.github.com/" + match[1] + "/" + repo + "/zip/HEAD", match[1] + "/" + repo, nil
		}
	}
	return "", "", errors.New("Enter a GitHub repository URL like https://github.com/owner/repository")
}

func DownloadGitHubArchive(ctx context.Context, archiveURL string, destination io.Writer) error {
	client := &http.Client{
		Timeout: time.Minute,
		CheckRedirect: func(*http.Request, []*http.Request) error {
			return http.ErrUseLastResponse
		},
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, archiveURL, nil)
	if err != nil {
		return err
	}
	response, err := client.Do(req)
	if err != nil {
		return errors.New("Could not reach GitHub. Try again or upload a ZIP")
	}
	defer response.Body.Close()

	switch response.StatusCode {
	case http.StatusOK:
	case http.StatusNotFound, http.StatusUnauthorized, http.StatusConflict:
		return errors.New("GitHub repository is missing, private, or empty")
	default:
		return errors.New("GitHub could not provide the archive. Try again or upload a ZIP")
	}
	if response.ContentLength > MaxArchiveBytes {
		return errors.New("The GitHub archive exceeds 100 MB")
	}
	size, err := io.Copy(destination, io.LimitReader(response.Body, MaxArchiveBytes+1))
	if err != nil {
		return errors.New("Could not download the GitHub archive")
	}
	if size > MaxArchiveBytes {
		return errors.New("The GitHub archive exceeds 100 MB")
	}
	return nil
}
