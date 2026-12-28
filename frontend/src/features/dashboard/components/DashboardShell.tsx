import Link from 'next/link'
import { SidebarNav } from './SidebarNav'

interface DashboardShellProps {
  children: React.ReactNode
  userName: string
  userEmail: string
  avatarUrl?: string | null
}

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3 focus-visible:outline-accent">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6 text-accent">
        <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-white">RateYourProject</span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-muted">Career kit</span>
      </span>
    </Link>
  )
}

function Avatar({ name, avatarUrl }: { name: string; avatarUrl?: string | null }) {
  if (avatarUrl) {
    return <img src={avatarUrl} alt={name || 'User'} className="h-9 w-9 rounded-full object-cover ring-1 ring-white/10" />
  }
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.07] text-xs font-semibold text-muted-light ring-1 ring-white/10">
      {(name || 'U')[0].toUpperCase()}
    </span>
  )
}

export function DashboardShell({ children, userName, userEmail, avatarUrl }: DashboardShellProps) {
  const displayName = userName || userEmail
  return (
    <div className="relative min-h-screen bg-surface-950 text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/[0.06] bg-surface-950/70 backdrop-blur-xl lg:flex">
        <div className="px-5 py-5">
          <Brand />
        </div>
        <div className="mt-2 flex-1">
          <SidebarNav />
        </div>
        <div className="border-t border-white/[0.06] p-3">
          <Link
            href="/profile"
            className="flex items-center gap-3 rounded-2xl px-2.5 py-2.5 transition-colors duration-300 hover:bg-white/[0.04]"
          >
            <Avatar name={displayName} avatarUrl={avatarUrl} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-white">{displayName}</span>
              <span className="block truncate text-xs text-muted">{userEmail}</span>
            </span>
          </Link>
        </div>
      </aside>

      <div className="relative z-10 lg:pl-64">
        <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-surface-950/80 backdrop-blur-xl lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Brand />
            <Link href="/profile" aria-label="Open profile" className="focus-visible:outline-accent">
              <Avatar name={displayName} avatarUrl={avatarUrl} />
            </Link>
          </div>
          <div className="border-t border-white/[0.04]">
            <SidebarNav mobile />
          </div>
        </header>

        <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-10 md:px-8 md:py-14">{children}</main>
      </div>
    </div>
  )
}
