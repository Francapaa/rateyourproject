import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/ui/PageHeader'
import { TakeHomeResult, getTakeHome } from '@/features/take-homes'

export const metadata: Metadata = {
  title: 'Take-home review',
  description: 'Tech-lead feedback on your take-home assignment.',
  robots: { index: false, follow: false },
}

interface TakeHomeDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function TakeHomeDetailPage({ params }: TakeHomeDetailPageProps) {
  const { id } = await params
  const evaluation = await getTakeHome(id)
  if (!evaluation) notFound()

  return (
    <div>
      <PageHeader
        eyebrow="Take-home review"
        title={evaluation.title}
        description={`Reviewed as a ${evaluation.role.replace('-', ' ')} ${evaluation.seniority.replace('-', ' ')} candidate.`}
        backHref="/take-homes"
        backLabel="Back to take-homes"
      />
      <TakeHomeResult evaluation={evaluation} />
    </div>
  )
}
