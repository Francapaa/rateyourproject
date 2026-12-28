import type { Metadata } from 'next'
import Link from 'next/link'
import { fetchFromApiServer } from '@/lib/api-server'
import type { ProfileData } from '@/types/profile'
import { PageHeader } from '@/components/ui/PageHeader'
import { PROJECT_LIMIT } from '@/features/dashboard'
import { NewProjectButton, ProjectList, getProjects } from '@/features/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Evaluate your software projects and track your hireability scores.',
  robots: { index: false, follow: false },
}

export default async function ProjectsPage() {
  const [profile, projects] = await Promise.all([
    fetchFromApiServer<ProfileData>('/api/auth/me'),
    getProjects(),
  ])
  const profileConfigured = Boolean(profile?.role && profile?.seniority)
  const atLimit = projects.length >= PROJECT_LIMIT
  const canCreate = profileConfigured && !atLimit

  return (
    <div>
      <PageHeader
        eyebrow="Project reviews"
        title="Projects"
        description="Paste a public GitHub link or upload a ZIP. Each review scores six hireability dimensions and gives you concrete improvements."
        action={canCreate ? <NewProjectButton /> : undefined}
      />

      <div className="animate-rise mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-surface-900/50 px-4 py-3 text-sm [animation-delay:60ms]">
        <span className="text-muted-light">
          <span className="font-semibold text-white">{projects.length}</span> of {PROJECT_LIMIT} project review slots used
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: PROJECT_LIMIT }).map((_, index) => (
            <span
              key={index}
              className={`h-1.5 w-10 rounded-full transition-colors duration-500 ${index < projects.length ? 'bg-accent' : 'bg-white/[0.08]'}`}
            />
          ))}
        </div>
      </div>

      {!profileConfigured && (
        <div className="animate-rise mb-6 flex flex-col gap-4 rounded-3xl border border-accent/20 bg-accent/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-muted-light">
            Choose your role and seniority before starting a project review so the score reflects your target job.
          </p>
          <Link
            href="/profile"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light"
          >
            Set up profile
          </Link>
        </div>
      )}

      {atLimit && (
        <div className="animate-rise mb-6 rounded-3xl border border-amber-400/20 bg-amber-400/[0.06] px-5 py-4 text-sm leading-relaxed text-amber-200/90 [animation-delay:100ms]">
          You have reached the limit of {PROJECT_LIMIT} project reviews. Revisit the feedback from your existing reviews before your next interview.
        </div>
      )}

      {projects.length > 0 ? (
        <ProjectList projects={projects} />
      ) : (
        <div className="animate-rise rounded-3xl border border-dashed border-white/[0.1] bg-white/[0.015] px-6 py-16 text-center [animation-delay:140ms]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
              <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
              <path d="M12 22V12m0 0 10-3.5M12 12 2 8.5" />
            </svg>
          </div>
          <h2 className="mt-4 font-display text-lg font-semibold text-white">No project reviews yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-light">
            Start with the project you are most proud of. You will get a scorecard you can share and a list of improvements.
          </p>
          {canCreate && (
            <div className="mt-5 flex justify-center">
              <NewProjectButton />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
