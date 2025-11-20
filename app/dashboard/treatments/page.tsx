'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAuth } from '@/contexts/auth-context'
import { database } from '@/lib/database'
import { Pet, TreatmentRecord } from '@/types'
import { formatDate } from '@/lib/utils'

type TreatmentWithPet = TreatmentRecord & { pet: Pet }

export default function TreatmentsPage() {
  const { user } = useAuth()
  const [records, setRecords] = useState<TreatmentWithPet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user?.id) {
      loadRecords()
    } else {
      setLoading(false)
    }
  }, [user?.id])

  const loadRecords = async () => {
    try {
      setLoading(true)
      const data = await database.treatments.getOwnerTreatments(user!.id)
      setRecords(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load treatments')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Care log</p>
          <h1 className="text-3xl font-bold text-white">Treatments</h1>
          <p className="text-white/70 mt-1">Manage medical treatments</p>
        </div>
        <Card className="bg-white/90">
          <CardContent className="text-center py-10 text-slate-600">
            Please sign in to view treatment records.
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Care log</p>
          <h1 className="text-3xl font-bold text-white">Treatments</h1>
          <p className="text-white/70 mt-1">Manage medical treatments</p>
        </div>
        <Link href="/dashboard/treatments/new">
          <Button>Add Treatment</Button>
        </Link>
      </div>

      {loading ? (
        <Card className="bg-white/90">
          <CardContent className="text-center py-12 text-slate-500">
            Loading treatment records...
          </CardContent>
        </Card>
      ) : error ? (
        <Card className="bg-white/90">
          <CardContent className="text-center py-12 text-red-600">
            {error}
          </CardContent>
        </Card>
      ) : records.length === 0 ? (
        <Card className="bg-white/90">
          <CardContent className="text-center py-12">
            <p className="text-slate-600 mb-4">No treatment records yet</p>
            <Link href="/dashboard/treatments/new">
              <Button>Add Your First Treatment</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-white/95 shadow-2xl shadow-indigo-500/5">
          <CardHeader>
            <CardTitle>Recent Records</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pet</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Diagnosis</TableHead>
                  <TableHead>Treatment</TableHead>
                  <TableHead>Medication</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.treatmentId}>
                    <TableCell className="font-medium">
                      <Link
                        href={`/dashboard/pets/${record.pet.petId}`}
                        className="text-blue-600 hover:underline"
                      >
                        {record.pet.name}
                      </Link>
                    </TableCell>
                    <TableCell>{formatDate(record.treatmentDate)}</TableCell>
                    <TableCell>{record.diagnosis ?? '—'}</TableCell>
                    <TableCell>
                      {record.treatment ? record.treatment.slice(0, 60) : '—'}
                    </TableCell>
                    <TableCell>{record.medication ?? '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}