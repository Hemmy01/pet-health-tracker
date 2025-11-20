'use client'

import { useMemo } from 'react'
import { format } from 'date-fns'
import { Menu, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth-context'

type HeaderProps = {
  onToggleSidebar?: () => void
}

export function Header({ onToggleSidebar }: HeaderProps) {
  const { user, signOut } = useAuth()
  const initials = useMemo(() => {
    if (!user?.email) return 'P'
    const [name] = user.email.split('@')
    return name
      .split('.')
      .map(part => part[0]?.toUpperCase())
      .join('')
      .slice(0, 2)
  }, [user?.email])

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-white/80 backdrop-blur-2xl">
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200 bg-white lg:hidden"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation"
          >
            <Menu className="h-5 w-5 text-slate-700" />
          </button>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Dashboard</p>
            <h1 className="text-xl font-semibold text-slate-900">Pet Health HQ</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end text-sm text-slate-500">
            <span className="text-slate-900 font-medium">{user?.email}</span>
            <span>{format(new Date(), 'EEE, MMM d')}</span>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold">
            {initials}
          </div>
          <Button
            variant="outline"
            size="icon"
            className="sm:hidden"
            onClick={signOut}
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4 text-slate-900" />
          </Button>
          <Button className="hidden sm:inline-flex" variant="default" onClick={signOut}>
            Sign Out
          </Button>
        </div>
      </div>
    </header>
  )
}
