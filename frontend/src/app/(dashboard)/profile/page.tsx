import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProfileForm } from '@/components/profile/ProfileForm'

export const metadata: Metadata = {
  title: 'Profile',
  description: 'Set up your role and seniority to get detailed hireability analyses.',
  robots: { index: false, follow: false },
}

export default async function ProfilePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="max-w-2xl">
      <PageHeader
        eyebrow="Candidate profile"
        title="Profile"
        description="Set up your target role and seniority to calibrate every project, take-home, and system design review."
        backHref="/dashboard"
      />
      <ProfileForm />
    </div>
  )
}
