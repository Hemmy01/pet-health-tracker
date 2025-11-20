'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { PawPrint, Syringe, Stethoscope, Sparkles, PlusCircle } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'
import { usePetContext } from '@/contexts/pet-context'
import { database } from '@/lib/database'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Stat = {
  label: string
  value: number | string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  accent: string
  hint: string
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { pets, loading: petsLoading } = usePetContext()
  const [vaccinationCount, setVaccinationCount] = useState<number | null>(null)
  const [treatmentCount, setTreatmentCount] = useState<number | null>(null)
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    if (!user?.id) return
    let cancelled = false

    async function loadStats() {
      if (!user?.id) return;
      try {
        setLoadingStats(true)
        const [vaccinations, treatments] = await Promise.all([
          database.vaccinations.getOwnerVaccinations(user.id),
          database.treatments.getOwnerTreatments(user.id),
        ])
        if (!cancelled) {
          setVaccinationCount(vaccinations.length)
          setTreatmentCount(treatments.length)
        }
      } finally {
        if (!cancelled) {
          setLoadingStats(false)
        }
      }
    }

    loadStats()
    return () => {
      cancelled = true
    }
  }, [user?.id])

  const stats: Stat[] = useMemo(() => {
    const petTotal = petsLoading ? '—' : pets.length
    return [
      {
        label: 'Total Pets',
        value: petTotal,
        icon: PawPrint,
        accent: 'from-emerald-400 to-green-500',
        hint: pets.length ? 'All profiles are synced' : 'Add your first pet',
      },
      {
        label: 'Vaccination Records',
        value: loadingStats || vaccinationCount === null ? '—' : vaccinationCount,
        icon: Syringe,
        accent: 'from-sky-400 to-blue-500',
        hint: 'Stay on top of schedules',
      },
      {
        label: 'Treatments Logged',
        value: loadingStats || treatmentCount === null ? '—' : treatmentCount,
        icon: Stethoscope,
        accent: 'from-purple-400 to-indigo-500',
        hint: 'Keep medical history handy',
      },
    ]
  }, [pets.length, petsLoading, loadingStats, vaccinationCount, treatmentCount])

  const quickActions = [
    { label: 'Add New Pet', href: '/dashboard/pets/new' },
    { label: 'Record Vaccination', href: '/dashboard/vaccinations/new' },
    { label: 'Log Treatment', href: '/dashboard/treatments/new' },
  ]

  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <Card className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.2),_transparent_50%)]" />
          <CardHeader className="relative z-10">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.4em] text-white/60">
              <Sparkles className="h-4 w-4" />
              Welcome back
            </div>
            <CardTitle className="text-3xl text-white">
              Keep your pet&apos;s health journey on track
            </CardTitle>
            <p className="text-base font-normal text-white/75">
              Manage reminders, vaccinations, and treatments from a single, responsive dashboard.
            </p>
          </CardHeader>
          <CardContent className="relative z-10 flex flex-wrap gap-4 pt-4">
            {quickActions.map((action) => (
              <Link key={action.href} href={action.href}>
                <Button variant="secondary" className="shadow-lg shadow-black/10">
                  <PlusCircle className="mr-2 h-4 w-4 text-indigo-600" />
                  {action.label}
                </Button>
              </Link>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="flex flex-col gap-4 p-6">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.accent} text-white`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-500">{stat.label}</p>
                  <p className="text-3xl font-semibold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.hint}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Manage Pets"
            description="Create rich profiles with breed, weight, and health info."
            href="/dashboard/pets"
            icon={PawPrint}
          />
          <FeatureCard
            title="Vaccination Tracker"
            description="Log every vaccine dose with batch numbers and notes."
            href="/dashboard/vaccinations"
            icon={Syringe}
          />
          <FeatureCard
            title="Treatment Timeline"
            description="Maintain a detailed medical history for every pet."
            href="/dashboard/treatments"
            icon={Stethoscope}
          />
        </div>
      </section>
    </div>
  )
}

type FeatureCardProps = {
  title: string
  description: string
  href: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

function FeatureCard({ title, description, href, icon: Icon }: FeatureCardProps) {
  return (
    <Card className="relative overflow-hidden p-6 transition-shadow hover:shadow-2xl hover:shadow-indigo-500/10">
      <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/40 to-white/20" />
      <div className="relative flex flex-col gap-4">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/60 bg-white/70 text-indigo-600">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-600">{description}</p>
        </div>
        <Link href={href} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
          Explore →
        </Link>
      </div>
    </Card>
  )
}
