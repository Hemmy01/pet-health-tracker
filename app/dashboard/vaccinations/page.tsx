'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAuth } from '@/contexts/auth-context'
import { database } from '@/lib/database'
import { Pet, VaccinationRecord, Vaccine } from '@/types'
import { formatDate } from '@/lib/utils'

type VaccinationWithRelations = VaccinationRecord & { pet: Pet; vaccine?: Vaccine }

export default function VaccinationsPage() {
  const { user } = useAuth()
  const [records, setRecords] = useState<VaccinationWithRelations[]>([])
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
      const data = await database.vaccinations.getOwnerVaccinations(user!.id)
      setRecords(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vaccinations')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Health log</p>
          <h1 className="text-3xl font-bold text-white">Vaccinations</h1>
          <p className="text-white/70 mt-1">Manage vaccination records</p>
        </div>
        <Card className="bg-white/90">
          <CardContent className="text-center py-10 text-slate-600">
            Please sign in to view vaccination records.
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Health log</p>
          <h1 className="text-3xl font-bold text-white">Vaccinations</h1>
          <p className="text-white/70 mt-1">Manage vaccination records</p>
        </div>
        <Link href="/dashboard/vaccinations/new">
          <Button>Record Vaccination</Button>
        </Link>
      </div>

      {loading ? (
        <Card className="bg-white/90">
          <CardContent className="text-center py-12 text-slate-500">
            Loading vaccination records...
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
            <p className="text-slate-600 mb-4">No vaccination records yet</p>
            <Link href="/dashboard/vaccinations/new">
              <Button>Record Your First Vaccination</Button>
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
                  <TableHead>Vaccine</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Batch #</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.recordId}>
                    <TableCell className="font-medium">
                      <Link
                        href={`/dashboard/pets/${record.pet.petId}`}
                        className="text-blue-600 hover:underline"
                      >
                        {record.pet.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      {record.vaccine?.vaccineName ?? 'Unknown'}
                      {record.vaccine?.manufacturer && (
                        <span className="block text-xs text-gray-500">
                          {record.vaccine.manufacturer}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>{formatDate(record.dateAdministered)}</TableCell>
                    <TableCell>{record.batchNumber ?? '—'}</TableCell>
                    <TableCell>{record.notes ?? '—'}</TableCell>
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