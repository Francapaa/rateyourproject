import { ProjectCard } from './ProjectCard'
import type { AnalysisResult } from '@/types/analysis'

interface ProjectListProps {
  projects: AnalysisResult[]
}

export function ProjectList({ projects }: ProjectListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  )
}
