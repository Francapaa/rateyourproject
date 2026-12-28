'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarNavProps {
  mobile?: boolean
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: 'overview' },
  { href: '/projects', label: 'Projects', icon: 'projects' },
  { href: '/take-homes', label: 'Take-homes', icon: 'takehomes' },
  { href: '/system-design', label: 'System design', icon: 'design' },
  { href: '/profile', label: 'Profile', icon: 'profile' },
] as const

function NavIcon({ name }: { name: (typeof NAV_ITEMS)[number]['icon'] }) {
  if (name === 'overview') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )
  }
  if (name === 'projects') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
        <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
        <path d="M12 22V12m0 0 10-3.5M12 12 2 8.5" />
      </svg>
    )
  }
  if (name === 'takehomes') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
        <path strokeLinecap="round" d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    )
  }
  if (name === 'design') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
        <rect x="3" y="4" width="7" height="5" rx="1.5" />
        <rect x="14" y="4" width="7" height="5" rx="1.5" />
        <rect x="8.5" y="15" width="7" height="5" rx="1.5" />
        <path strokeLinecap="round" d="M6.5 9v3h11V9M12 12v3" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]">
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" d="M4 20c0-4 4-7 8-7s8 3 8 7" />
    </svg>
  )
}

function isActive(pathname: string, href: string): boolean {
  if (href === '/dashboard') return pathname === '/dashboard'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SidebarNav({ mobile = false }: SidebarNavProps) {
  const pathname = usePathname()

  if (mobile) {
    return (
      <nav aria-label="Main navigation" className="flex items-center gap-1 overflow-x-auto px-3 py-2">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300 ease-spring ${
                active ? 'bg-white/[0.08] text-white' : 'text-muted-light hover:bg-white/[0.04] hover:text-white'
              }`}
            >
              <NavIcon name={item.icon} />
              {item.label}
            </Link>
          )
        })}
      </nav>
    )
  }

  return (
    <nav aria-label="Main navigation" className="flex flex-col gap-1 px-3">
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ease-spring ${
              active
                ? 'bg-white/[0.07] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]'
                : 'text-muted-light hover:bg-white/[0.035] hover:text-white'
            }`}
          >
            {active && <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-accent" />}
            <span className={`transition-colors duration-300 ${active ? 'text-accent' : 'text-muted group-hover:text-muted-light'}`}>
              <NavIcon name={item.icon} />
            </span>
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
