'use client'

import Link from 'next/link'
import { PawPrint, PlusCircle } from 'lucide-react'
import { usePetContext } from '@/contexts/pet-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'

const gradients = [
  'from-emerald-400/80 via-emerald-500/80 to-teal-500/80',
  'from-blue-400/80 via-indigo-500/80 to-purple-500/80',
  'from-rose-400/80 via-pink-500/80 to-fuchsia-500/80',
  'from-amber-400/80 via-orange-500/80 to-red-500/80',
]

export default function PetsPage() {
  const { pets, loading, error } = usePetContext()

  if (loading) {
    return <div className="flex justify-center py-16 text-white/70">Loading pets...</div>
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-red-100">
        Error: {error}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Companions</p>
          <h1 className="text-3xl font-semibold text-white">My Pets</h1>
          <p className="text-white/70">A centralized view of every furry friend you care for.</p>
        </div>
        <Link href="/dashboard/pets/new">
          <Button className="inline-flex items-center gap-2">
            <PlusCircle className="h-4 w-4" />
            Add New Pet
          </Button>
        </Link>
      </div>

      {pets.length === 0 ? (
        <Card className="text-center">
          <CardContent className="space-y-4 py-12 text-slate-600">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <PawPrint className="h-7 w-7" />
            </div>
            <p className="text-lg font-medium text-slate-900">No pets yet</p>
            <p className="text-sm text-slate-500">
              Start by registering your first pet to unlock personalized health tracking.
            </p>
            <Link href="/dashboard/pets/new">
              <Button>Add Your First Pet</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {pets.map((pet, index) => {
            const gradient = gradients[index % gradients.length]
            return (
              <Card
                key={pet.petId}
                className="relative overflow-hidden border-0 bg-slate-900/40 text-white shadow-2xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-70`} />
                <div className="absolute inset-0 bg-slate-950/40" />
                <div className="relative">
                  <CardHeader className="space-y-1">
                    <CardTitle className="flex items-center justify-between text-white">
                      <span>{pet.name}</span>
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs uppercase tracking-wide">
                        {pet.species}
                      </span>
                    </CardTitle>
                    <p className="text-sm text-white/80">
                      {pet.gender ? `${pet.gender} · ` : ''}
                      {pet.breed ?? 'Mixed breed'}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-white/90">
                    {pet.dob && (
                      <InfoRow label="Birthday" value={formatDate(pet.dob)} />
                    )}
                    {pet.weight && (
                      <InfoRow label="Weight" value={`${pet.weight} kg`} />
                    )}
                    <InfoRow
                      label="Owner ID"
                      value={pet.ownerId.slice(0, 8).toUpperCase()}
                    />
                    <div className="pt-4">
                      <Link href={`/dashboard/pets/${pet.petId}`}>
                        <Button variant="outline" className="w-full border-white/40 text-white">
                          View Health Records
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs uppercase tracking-wide text-white/80">
      <span className="text-white/60">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}
