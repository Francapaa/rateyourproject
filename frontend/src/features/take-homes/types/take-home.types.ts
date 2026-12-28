import type { FeedbackItem } from '@/components/ui/FeedbackCards'

export interface TakeHomeEvaluation {
  id: string
  title: string
  assignment_name: string
  solution_name: string
  role: string
  seniority: string
  verdict: string
  score: number
  dimensions: Record<string, number>
  summary: string
  strengths: string[]
  gaps: string[]
  feedback: FeedbackItem[]
  follow_up_questions: string[]
  next_steps: string[]
  created_at: string
}

export interface TakeHomeSubmission {
  title: string
  assignmentFile: File
  solutionFile?: File
  githubUrl?: string
}
