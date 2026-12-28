import Link from 'next/link'
import { DimensionBars } from '@/components/ui/DimensionBars'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { formatShortDate } from '@/lib/format-date'
import { SCORE_AXES } from '@/lib/chat/score'
import { projectScore } from '@/features/dashboard'
import type { AnalysisResult } from '@/types/analysis'

interface ProjectCardProps {
  project: AnalysisResult
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const href = project.conversation_id ? `/chat/${project.conversation_id}` : '/projects'
  const delayClass = ['', '[animation-delay:70ms]', '[animation-delay:140ms]'][index] ?? ''
  return (
    <Link
      href={href}
      className={`group animate-rise block rounded-3xl border border-white/[0.08] bg-surface-900/60 p-5 shadow-card backdrop-blur-xl transition-all duration-500 ease-spring hover:-translate-y-0.5 hover:border-white/[0.14] hover:shadow-card-hover ${delayClass}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">Project review</p>
          <h3 className="mt-1.5 truncate font-display text-lg font-semibold text-white transition-colors duration-300 group-hover:text-accent-light">
            {project.title || 'Project review'}
          </h3>
          <p className="mt-1 truncate text-xs text-muted-light">
            {project.filename || 'Project'} · {formatShortDate(project.created_at)}
          </p>
        </div>
        <ScoreRing score={projectScore(project)} size="sm" />
      </div>
      <div className="mt-5">
        <DimensionBars dimensions={project.dimensions} axes={SCORE_AXES} />
      </div>
    </Link>
  )
}
