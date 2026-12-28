import type { Metadata } from 'next'
import Link from 'next/link'
import { fetchFromApiServer } from '@/lib/api-server'
import type { ProfileData } from '@/types/profile'
import { PageHeader } from '@/components/ui/PageHeader'
import { SYSTEM_DESIGN_LIMIT, SystemDesignWorkspace, getSystemDesigns } from '@/features/system-design'

export const metadata: Metadata = {
  title: 'New system design',
  description: 'Practice a system design interview in Excalidraw.',
  robots: { index: false, follow: false },
}

export default async function NewSystemDesignPage() {
  const [profile, designs] = await Promise.all([
    fetchFromApiServer<ProfileData>('/api/auth/me'),
    getSystemDesigns(),
  ])
  const atLimit = designs.length >= SYSTEM_DESIGN_LIMIT

  if (atLimit) {
    return (
      <div>
        <PageHeader
          eyebrow="System design practice"
          title="Limit reached"
          description={`You have used both of your system design slots (${SYSTEM_DESIGN_LIMIT}/${SYSTEM_DESIGN_LIMIT}).`}
          backHref="/system-design"
          backLabel="Back to system design"
        />
        <div className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card">
          <p className="text-sm leading-relaxed text-muted-light">
            Revisit your saved diagrams and interviewer feedback before your next interview.
          </p>
          <Link
            href="/system-design"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light"
          >
            View your designs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="New session"
        title="System design workspace"
        description="Pick a prompt, draw the architecture, and submit for interviewer feedback."
        backHref="/system-design"
        backLabel="Back to system design"
      />
      <SystemDesignWorkspace
        role={profile?.role || 'generalist'}
        seniority={profile?.seniority || 'mid-level'}
      />
    </div>
  )
}
