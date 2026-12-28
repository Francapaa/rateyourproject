import type { Metadata } from 'next'
import { fetchFromApiServer } from '@/lib/api-server'
import type { AnalysisResult } from '@/types/analysis'
import type { ProfileData } from '@/types/profile'
import { mockDesign, mockProfile, mockProjects, mockTakeHome } from '@/lib/preview-data'
import { DashboardOverview, buildCareerSummary } from '@/features/dashboard'
import { getTakeHomes } from '@/features/take-homes'
import { getSystemDesigns } from '@/features/system-design'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Track your interview readiness across project reviews, take-homes, and system design practice.',
  robots: { index: false, follow: false },
}

export default async function DashboardPage() {
  if (process.env.ALLOW_LOCAL_PREVIEW === '1') {
    const previewSummary = buildCareerSummary({
      profile: mockProfile,
      projects: mockProjects,
      takeHomes: [mockTakeHome],
      designs: [mockDesign],
    })
    return <DashboardOverview summary={previewSummary} profile={mockProfile} />
  }

  const [profile, projects, takeHomes, designs] = await Promise.all([
    fetchFromApiServer<ProfileData>('/api/auth/me'),
    fetchFromApiServer<AnalysisResult[]>('/api/analysis'),
    getTakeHomes(),
    getSystemDesigns(),
  ])

  const summary = buildCareerSummary({
    profile,
    projects: projects ?? [],
    takeHomes,
    designs,
  })

  return <DashboardOverview summary={summary} profile={profile} />
}
