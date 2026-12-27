package services

import "testing"

func TestGitHubArchive(t *testing.T) {
	for _, suffix := range []string{"", "/", ".git"} {
		archive, name, err := GitHubArchive("https://github.com/Owner/repository" + suffix)
		if err != nil || archive != "https://codeload.github.com/Owner/repository/zip/HEAD" || name != "Owner/repository" {
			t.Fatalf("unexpected archive for suffix %q: %s, %s, %v", suffix, archive, name, err)
		}
	}
	for _, invalid := range []string{
		"https://github.com/owner/..",
		"https://github.com/owner/repo/tree/main",
		"https://github.com:443/owner/repo",
		"https://github.com/owner/repo?foo=bar",
		"https://github.com/owner/repo%2Fextra",
		"https://github.com.example/owner/repo",
	} {
		if _, _, err := GitHubArchive(invalid); err == nil {
			t.Errorf("accepted invalid repository URL %s", invalid)
		}
	}
}
