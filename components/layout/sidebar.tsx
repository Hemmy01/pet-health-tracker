'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  PawPrint,
  Syringe,
  Stethoscope,
  UserRound,
  X,
} from 'lucide-react'

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Pets', href: '/dashboard/pets', icon: PawPrint },
  { name: 'Vaccinations', href: '/dashboard/vaccinations', icon: Syringe },
  { name: 'Treatments', href: '/dashboard/treatments', icon: Stethoscope },
  { name: 'Profile', href: '/dashboard/profile', icon: UserRound },
]

type SidebarProps = {
  isMobile?: boolean
  isOpen?: boolean
  onClose?: () => void
  className?: string
}

export function Sidebar({
  isMobile = false,
  isOpen = true,
  onClose,
  className,
}: SidebarProps) {
  const pathname = usePathname()

  return (
    <div
      className={cn(
        'flex h-full flex-col bg-gradient-to-b from-slate-950/95 via-slate-900/90 to-slate-950/95 text-white shadow-2xl shadow-slate-950/40 ring-1 ring-white/5',
        isMobile
          ? 'fixed inset-y-0 left-0 z-50 w-72 transform border-r border-white/10 transition-transform duration-300 lg:hidden'
          : 'hidden w-72 border-r border-white/5 lg:flex',
        isMobile && !isOpen ? '-translate-x-full' : 'translate-x-0',
        className
      )}
    >
      <div className="flex items-center justify-between px-6 py-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Pet HQ</p>
          <p className="text-lg font-semibold">Health Tracker</p>
        </div>
        {isMobile && (
          <button
            className="rounded-full border border-white/20 p-1 text-white/80 hover:text-white"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={cn(
                'group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-white/10 text-white shadow-lg shadow-slate-950/30'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              )}
            >
              <span
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-xl border border-white/10',
                  isActive ? 'bg-white/10 text-white' : 'bg-white/5 text-white/70'
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="px-6 pb-8 pt-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
          <p className="text-xs uppercase tracking-wide text-white/50">Need help?</p>
          <p className="mt-1 font-medium text-white">Reach out to your vet anytime.</p>
        </div>
      </div>
    </div>
  )
}
