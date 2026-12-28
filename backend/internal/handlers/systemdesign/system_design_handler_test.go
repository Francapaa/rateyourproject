package systemdesign

import (
	"strings"
	"testing"
)

func TestBuildDiagramSummaryIncludesComponentsConnectionsAndNotes(t *testing.T) {
	elements := []designElement{
		{ID: "api", Type: "rectangle", X: 0, Y: 0, Width: 160, Height: 80, BoundElements: []boundElement{{ID: "api-text", Type: "text"}}},
		{ID: "api-text", Type: "text", Text: "API Gateway", ContainerID: stringPtr("api")},
		{ID: "db", Type: "ellipse", X: 300, Y: 0, Width: 160, Height: 80},
		{ID: "db-text", Type: "text", Text: "Postgres", ContainerID: stringPtr("db")},
		{
			ID:           "arrow",
			Type:         "arrow",
			X:            160,
			Y:            40,
			StartBinding: &elementBinding{ElementID: "api"},
			EndBinding:   &elementBinding{ElementID: "db"},
			Points:       [][]float64{{0, 0}, {140, 0}},
		},
		{ID: "note", Type: "text", Text: "Cache hot reads with Redis"},
	}

	summary := buildDiagramSummary(elements)

	for _, expected := range []string{
		"- API Gateway [rectangle]",
		"- Postgres [ellipse]",
		"- API Gateway -> Postgres",
		"- Cache hot reads with Redis",
	} {
		if !strings.Contains(summary, expected) {
			t.Fatalf("expected summary to contain %q, got:\n%s", expected, summary)
		}
	}
}

func TestBuildDiagramSummaryFallsBackToNearestShapes(t *testing.T) {
	elements := []designElement{
		{ID: "client", Type: "rectangle", X: 0, Y: 0, Width: 100, Height: 60},
		{ID: "client-text", Type: "text", Text: "Client", ContainerID: stringPtr("client")},
		{ID: "server", Type: "rectangle", X: 400, Y: 0, Width: 100, Height: 60},
		{ID: "server-text", Type: "text", Text: "Server", ContainerID: stringPtr("server")},
		{ID: "arrow", Type: "arrow", X: 100, Y: 30, Points: [][]float64{{0, 0}, {300, 0}}},
	}

	summary := buildDiagramSummary(elements)

	if !strings.Contains(summary, "- Client -> Server") {
		t.Fatalf("expected nearest-shape connection, got:\n%s", summary)
	}
}

func stringPtr(value string) *string {
	return &value
}
