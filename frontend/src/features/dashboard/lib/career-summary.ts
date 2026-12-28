import { getAverageScore, getScoreAxes } from '@/lib/chat/score'
import type { AnalysisResult } from '@/types/analysis'
import type { ProfileData } from '@/types/profile'
import type { TakeHomeEvaluation } from '@/features/take-homes'
import type { SystemDesignEvaluation } from '@/features/system-design'
import { TAKE_HOME_LIMIT } from '@/features/take-homes'
import { SYSTEM_DESIGN_LIMIT } from '@/features/system-design'

export const PROJECT_LIMIT = 2

export interface CareerInput {
  profile: ProfileData | null
  projects: AnalysisResult[]
  takeHomes: TakeHomeEvaluation[]
  designs: SystemDesignEvaluation[]
}

export interface CareerActivity {
  id: string
  kind: 'project' | 'take_home' | 'system_design'
  title: string
  score: number
  verdict?: string
  createdAt: string
  href: string
}

export interface CareerAction {
  title: string
  description: string
  href: string
  cta: string
}

export interface CareerSummary {
  profileConfigured: boolean
  counts: {
    projects: number
    takeHomes: number
    designs: number
    total: number
  }
  limits: {
    projects: number
    takeHomes: number
    designs: number
  }
  averageScore: number
  bestScore: number
  categoryScores: {
    projects: number | null
    takeHomes: number | null
    designs: number | null
  }
  readiness: number
  nextAction: CareerAction
  activity: CareerActivity[]
}

export function projectScore(project: AnalysisResult): number {
  return getAverageScore(getScoreAxes(project.dimensions))
}

function average(values: number[]): number | null {
  if (values.length === 0) return null
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
}

export function buildCareerSummary({ profile, projects, takeHomes, designs }: CareerInput): CareerSummary {
  const profileConfigured = Boolean(profile?.role && profile?.seniority)
  const projectScores = projects.map(projectScore)
  const takeHomeScores = takeHomes.map((item) => item.score)
  const designScores = designs.map((item) => item.score)
  const allScores = [...projectScores, ...takeHomeScores, ...designScores]

  const categoryScores = {
    projects: average(projectScores),
    takeHomes: average(takeHomeScores),
    designs: average(designScores),
  }
  const averageScore = average(allScores) ?? 0
  const bestScore = allScores.length > 0 ? Math.max(...allScores) : 0
  const tracksStarted = [categoryScores.projects, categoryScores.takeHomes, categoryScores.designs].filter(
    (score) => score !== null
  ).length
  const coverageMultiplier = 0.9 + 0.1 * (tracksStarted / 3)
  const profileMultiplier = profileConfigured ? 1 : 0.85
  const readiness = allScores.length === 0 ? 0 : Math.min(100, Math.round(averageScore * coverageMultiplier * profileMultiplier))

  const counts = {
    projects: projects.length,
    takeHomes: takeHomes.length,
    designs: designs.length,
    total: projects.length + takeHomes.length + designs.length,
  }

  const activity: CareerActivity[] = [
    ...projects.map((project) => ({
      id: `project-${project.id}`,
      kind: 'project' as const,
      title: project.title || project.filename || 'Project review',
      score: projectScore(project),
      createdAt: project.created_at,
      href: project.conversation_id ? `/chat/${project.conversation_id}` : '/projects',
    })),
    ...takeHomes.map((item) => ({
      id: `take-home-${item.id}`,
      kind: 'take_home' as const,
      title: item.title,
      score: item.score,
      verdict: item.verdict,
      createdAt: item.created_at,
      href: `/take-homes/${item.id}`,
    })),
    ...designs.map((item) => ({
      id: `design-${item.id}`,
      kind: 'system_design' as const,
      title: item.title,
      score: item.score,
      verdict: item.verdict,
      createdAt: item.created_at,
      href: `/system-design/${item.id}`,
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const nextAction = pickNextAction({
    profileConfigured,
    counts,
    categoryScores,
  })

  return {
    profileConfigured,
    counts,
    limits: {
      projects: PROJECT_LIMIT,
      takeHomes: TAKE_HOME_LIMIT,
      designs: SYSTEM_DESIGN_LIMIT,
    },
    averageScore,
    bestScore,
    categoryScores,
    readiness,
    nextAction,
    activity,
  }
}

function pickNextAction({
  profileConfigured,
  counts,
  categoryScores,
}: {
  profileConfigured: boolean
  counts: CareerSummary['counts']
  categoryScores: CareerSummary['categoryScores']
}): CareerAction {
  if (!profileConfigured) {
    return {
      title: 'Set up your candidate profile',
      description: 'Choose your target role and seniority so every review is calibrated to the job you want.',
      href: '/profile',
      cta: 'Complete profile',
    }
  }
  if (counts.projects === 0) {
    return {
      title: 'Evaluate your first project',
      description: 'Turn a GitHub repository or ZIP into a hireability score with concrete next steps.',
      href: '/projects',
      cta: 'Evaluate a project',
    }
  }
  if (counts.takeHomes === 0) {
    return {
      title: 'Get a take-home reviewed like a tech lead',
      description: 'Upload the assignment and your solution to see what an interviewer would flag.',
      href: '/take-homes/new',
      cta: 'Review a take-home',
    }
  }
  if (counts.designs === 0) {
    return {
      title: 'Rehearse a system design interview',
      description: 'Sketch the architecture in Excalidraw and get staff-engineer level feedback.',
      href: '/system-design/new',
      cta: 'Practice system design',
    }
  }
  if (counts.projects < PROJECT_LIMIT) {
    return {
      title: 'You have one project slot left',
      description: 'Evaluate another project to show a broader range of work.',
      href: '/projects',
      cta: 'Evaluate another project',
    }
  }
  if (counts.takeHomes < TAKE_HOME_LIMIT) {
    return {
      title: 'Review a second take-home',
      description: 'Use your remaining take-home review to practice a different kind of assignment.',
      href: '/take-homes/new',
      cta: 'Review another take-home',
    }
  }
  if (counts.designs < SYSTEM_DESIGN_LIMIT) {
    return {
      title: 'Try a second system design prompt',
      description: 'You have one system design slot left. Pick a different prompt and compare feedback.',
      href: '/system-design/new',
      cta: 'Practice another design',
    }
  }

  const weakest = [
    { key: 'projects', label: 'project', score: categoryScores.projects ?? 0 },
    { key: 'takeHomes', label: 'take-home', score: categoryScores.takeHomes ?? 0 },
    { key: 'designs', label: 'system design', score: categoryScores.designs ?? 0 },
  ].sort((a, b) => a.score - b.score)[0]

  return {
    title: `Sharpen your weakest area: ${weakest.label}`,
    description: 'You have used every review slot. Revisit the feedback and practice the follow-up questions.',
    href: weakest.key === 'projects' ? '/projects' : weakest.key === 'takeHomes' ? '/take-homes' : '/system-design',
    cta: 'Review feedback',
  }
}
