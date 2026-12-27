import { describe, expect, it } from 'vitest'
import type { AnalysisResult } from '@/types/analysis'
import { getAverageScore, getScoreAxes } from './score'
import { shareProjectName } from './share-card'

const result: AnalysisResult = {
  id: 'analysis',
  filename: 'owner/sample.zip',
  title: 'Sample evaluation',
  dimensions: {
    architecture: 80,
    code_quality: 70,
    testing: 50,
    documentation: 100,
    product_idea: 70,
    maintainability: 80,
  },
  improvements: [],
  created_at: '',
}

describe('share scorecard', () => {
  it('keeps a GitHub project name and removes the extension from ZIP uploads', () => {
    expect(shareProjectName(result)).toBe('owner/sample.zip')
    expect(shareProjectName({ ...result, filename: 'sample.ZIP' })).toBe('sample')
  })

  it('uses the saved evaluation title when an older result has no project name', () => {
    expect(shareProjectName({ ...result, filename: '' })).toBe('Sample evaluation')
  })

  it('uses the overall average of the six displayed scores', () => {
    expect(getAverageScore(getScoreAxes(result.dimensions))).toBe(75)
  })
})
