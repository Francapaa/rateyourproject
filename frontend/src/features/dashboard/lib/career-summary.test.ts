import { describe, expect, it } from 'vitest'
import type { AnalysisResult } from '@/types/analysis'
import type { ProfileData } from '@/types/profile'
import type { TakeHomeEvaluation } from '@/features/take-homes'
import type { SystemDesignEvaluation } from '@/features/system-design'
import { buildCareerSummary, projectScore } from './career-summary'

const profile: ProfileData = {
  id: 'user',
  email: 'dev@example.com',
  name: 'Dev',
  avatar_url: null,
  role: 'backend',
  seniority: 'mid-level',
  is_premium: false,
}

const project: AnalysisResult = {
  id: 'project-1',
  conversation_id: 'conversation-1',
  filename: 'owner/repo',
  title: 'Repo review',
  dimensions: {
    architecture: 80,
    code_quality: 80,
    testing: 60,
    documentation: 80,
    product_idea: 60,
    maintainability: 100,
  },
  improvements: [],
  created_at: '2026-12-20T10:00:00Z',
}

const takeHome: TakeHomeEvaluation = {
  id: 'take-1',
  title: 'Orders API',
  assignment_name: 'orders.md',
  solution_name: 'solution.md',
  role: 'backend',
  seniority: 'mid-level',
  verdict: 'hire',
  score: 70,
  dimensions: {},
  summary: 'Solid solution.',
  strengths: [],
  gaps: [],
  feedback: [],
  follow_up_questions: [],
  next_steps: [],
  created_at: '2026-12-21T10:00:00Z',
}

const design: SystemDesignEvaluation = {
  id: 'design-1',
  title: 'URL shortener',
  brief: 'Design a URL shortener for high traffic.',
  role: 'backend',
  seniority: 'mid-level',
  verdict: 'strong_hire',
  score: 90,
  dimensions: {},
  summary: 'Strong design.',
  covered: [],
  gaps: [],
  feedback: [],
  follow_up_questions: [],
  next_steps: [],
  created_at: '2026-12-22T10:00:00Z',
}

describe('career summary', () => {
  it('averages the six project dimensions', () => {
    expect(projectScore(project)).toBe(77)
  })

  it('merges activity newest first and computes counts and scores', () => {
    const summary = buildCareerSummary({ profile, projects: [project], takeHomes: [takeHome], designs: [design] })

    expect(summary.counts).toEqual({ projects: 1, takeHomes: 1, designs: 1, total: 3 })
    expect(summary.averageScore).toBe(79)
    expect(summary.bestScore).toBe(90)
    expect(summary.readiness).toBe(79)
    expect(summary.activity.map((item) => item.kind)).toEqual(['system_design', 'take_home', 'project'])
    expect(summary.activity[2].href).toBe('/chat/conversation-1')
  })

  it('recommends profile setup first and take-homes after a project review', () => {
    expect(buildCareerSummary({ profile: null, projects: [], takeHomes: [], designs: [] }).nextAction.href).toBe('/profile')
    expect(buildCareerSummary({ profile, projects: [project], takeHomes: [], designs: [] }).nextAction.href).toBe('/take-homes/new')
    expect(
      buildCareerSummary({ profile, projects: [project], takeHomes: [takeHome], designs: [] }).nextAction.href
    ).toBe('/system-design/new')
  })

  it('uses remaining slots before declaring the review tracks complete', () => {
    const summary = buildCareerSummary({ profile, projects: [project], takeHomes: [takeHome], designs: [design] })
    expect(summary.nextAction.href).toBe('/projects')
  })
})
