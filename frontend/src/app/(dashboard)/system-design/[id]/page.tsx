import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/ui/PageHeader'
import { SystemDesignResult, SystemDesignViewer, getSystemDesign } from '@/features/system-design'

export const metadata: Metadata = {
  title: 'System design review',
  description: 'Interviewer feedback on your system design diagram.',
  robots: { index: false, follow: false },
}

interface SystemDesignDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function SystemDesignDetailPage({ params }: SystemDesignDetailPageProps) {
  const { id } = await params
  const evaluation = await getSystemDesign(id)
  if (!evaluation) notFound()

  return (
    <div>
      <PageHeader
        eyebrow="System design review"
        title={evaluation.title}
        description={`Practiced as a ${evaluation.role.replace('-', ' ')} ${evaluation.seniority.replace('-', ' ')} candidate.`}
        backHref="/system-design"
        backLabel="Back to system design"
      />
      <div className="space-y-6">
        <SystemDesignViewer scene={evaluation.scene} />
        <SystemDesignResult evaluation={evaluation} />
      </div>
    </div>
  )
}
