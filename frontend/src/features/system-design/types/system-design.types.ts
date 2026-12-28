import type { FeedbackItem } from '@/components/ui/FeedbackCards'

export interface SystemDesignScene {
  elements?: unknown[]
}

export interface SystemDesignEvaluation {
  id: string
  title: string
  brief: string
  role: string
  seniority: string
  verdict: string
  score: number
  dimensions: Record<string, number>
  summary: string
  covered: string[]
  gaps: string[]
  feedback: FeedbackItem[]
  follow_up_questions: string[]
  next_steps: string[]
  created_at: string
  scene?: SystemDesignScene
}
