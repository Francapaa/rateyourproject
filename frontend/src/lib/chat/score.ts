export const SCORE_AXES = [
  { key: 'architecture', label: 'Architecture' },
  { key: 'code_quality', label: 'Code quality' },
  { key: 'testing', label: 'Testing' },
  { key: 'documentation', label: 'Documentation' },
  { key: 'product_idea', label: 'Product idea' },
  { key: 'maintainability', label: 'Maintainability' },
] as const

export function getScoreAxes(dimensions: Record<string, number>) {
  return SCORE_AXES.map(({ key, label }) => {
    const score = dimensions[key]
    return { label, value: Number.isFinite(score) ? Math.max(0, Math.min(100, score)) : 0 }
  })
}

export function getAverageScore(axes: ReturnType<typeof getScoreAxes>) {
  return Math.round(axes.reduce((sum, axis) => sum + axis.value, 0) / axes.length)
}
