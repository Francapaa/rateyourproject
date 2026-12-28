import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { PageHeader } from '@/components/ui/PageHeader'
import { DashboardShell } from '@/features/dashboard'
import { TakeHomeResult, TakeHomeUploader } from '@/features/take-homes'
import { SystemDesignResult, SystemDesignWorkspace } from '@/features/system-design'
import { mockDesign, mockProfile, mockTakeHome } from '@/lib/preview-data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Local preview',
  robots: { index: false, follow: false },
}

type PreviewScreen = 'take-home-form' | 'take-home-result' | 'system-design' | 'design-result'

const SCREENS: { id: PreviewScreen | 'dashboard'; label: string; href: string }[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard' },
  { id: 'take-home-form', label: 'Take-home form', href: '/preview?screen=take-home-form' },
  { id: 'take-home-result', label: 'Take-home review', href: '/preview?screen=take-home-result' },
  { id: 'system-design', label: 'System design canvas', href: '/preview?screen=system-design' },
  { id: 'design-result', label: 'Design review', href: '/preview?screen=design-result' },
]

interface PreviewPageProps {
  searchParams: Promise<{ screen?: string }>
}

export default async function PreviewPage({ searchParams }: PreviewPageProps) {
  if (process.env.ALLOW_LOCAL_PREVIEW !== '1') notFound()

  const params = await searchParams
  if (!params.screen || params.screen === 'dashboard') redirect('/dashboard')
  const screen = (SCREENS.some((item) => item.id === params.screen && item.id !== 'dashboard')
    ? params.screen
    : 'take-home-form') as PreviewScreen

  return (
    <DashboardShell userName={mockProfile.name} userEmail={mockProfile.email}>
      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-accent/20 bg-accent/[0.05] p-3">
        <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">Local preview</span>
        {SCREENS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={screen === item.id ? 'page' : undefined}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors duration-300 ${
              screen === item.id
                ? 'border-accent/40 bg-accent text-surface-950'
                : 'border-white/[0.08] bg-white/[0.03] text-muted-light hover:border-accent/30 hover:text-white'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {screen === 'take-home-form' && (
        <div>
          <PageHeader
            eyebrow="New review"
            title="Review a take-home"
            description="Drop the assignment brief and your solution. We evaluate them as a tech lead hiring for your target role."
            backHref="/dashboard"
            backLabel="Back to dashboard"
          />
          <TakeHomeUploader defaultRole={mockProfile.role} defaultSeniority={mockProfile.seniority} />
        </div>
      )}

      {screen === 'take-home-result' && (
        <div>
          <PageHeader
            eyebrow="Take-home review"
            title={mockTakeHome.title}
            description={`Reviewed as a ${mockTakeHome.role.replace('-', ' ')} ${mockTakeHome.seniority.replace('-', ' ')} candidate.`}
            backHref="/dashboard"
            backLabel="Back to dashboard"
          />
          <TakeHomeResult evaluation={mockTakeHome} />
        </div>
      )}

      {screen === 'system-design' && (
        <div>
          <PageHeader
            eyebrow="New session"
            title="System design workspace"
            description="Pick a prompt, draw the architecture, and submit for interviewer feedback."
            backHref="/dashboard"
            backLabel="Back to dashboard"
          />
          <SystemDesignWorkspace role={mockProfile.role} seniority={mockProfile.seniority} />
        </div>
      )}

      {screen === 'design-result' && (
        <div>
          <PageHeader
            eyebrow="System design review"
            title={mockDesign.title}
            description={`Practiced as a ${mockDesign.role.replace('-', ' ')} ${mockDesign.seniority.replace('-', ' ')} candidate.`}
            backHref="/dashboard"
            backLabel="Back to dashboard"
          />
          <SystemDesignResult evaluation={mockDesign} />
        </div>
      )}
    </DashboardShell>
  )
}
