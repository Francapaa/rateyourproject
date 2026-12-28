import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { mockProfile } from '@/lib/preview-data'
import { DashboardShell } from '@/features/dashboard'

// Every dashboard route reads the authenticated user's session from cookies.
export const dynamic = 'force-dynamic'

function metadataValue(metadata: Record<string, unknown>, key: string): string | undefined {
  const value = metadata[key]
  return typeof value === 'string' && value.trim() ? value : undefined
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  if (process.env.ALLOW_LOCAL_PREVIEW === '1') {
    return (
      <DashboardShell userName={mockProfile.name} userEmail={mockProfile.email}>
        {children}
      </DashboardShell>
    )
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const metadata: Record<string, unknown> = user.user_metadata ?? {}
  const userName = metadataValue(metadata, 'full_name') ?? metadataValue(metadata, 'name') ?? user.email ?? ''
  const avatarUrl = metadataValue(metadata, 'avatar_url') ?? null

  return (
    <DashboardShell userName={userName} userEmail={user.email ?? ''} avatarUrl={avatarUrl}>
      {children}
    </DashboardShell>
  )
}
