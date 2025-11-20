'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { database } from '@/lib/database'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { useVaccinations } from '@/hooks/useVaccinations'
import { useTreatments } from '@/hooks/useTreatments'

export default function PetDetailPage() {
  const params = useParams()
  const petId = params.id as string
  
  const [pet, setPet] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const {
    vaccinations,
    loading: vaccinationsLoading,
    error: vaccinationsError,
  } = useVaccinations(petId)
  const {
    treatments,
    loading: treatmentsLoading,
    error: treatmentsError,
  } = useTreatments(petId)

  useEffect(() => {
    loadPet()
  }, [petId])

  const loadPet = async () => {
    try {
      const petData = await database.pets.getPet(petId)
      setPet(petData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load pet')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="flex justify-center p-8">Loading pet details...</div>
  }

  if (error || !pet) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error || 'Pet not found'}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">Pet Profile</p>
          <h1 className="text-3xl font-bold text-white">{pet.name}</h1>
          <p className="text-white/70 mt-1">Comprehensive health overview</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/vaccinations/new">
            <Button variant="outline" className="border-white/30 text-slate-900">
              Add Vaccination
            </Button>
          </Link>
          <Link href="/dashboard/treatments/new">
            <Button variant="outline" className="border-white/30 text-slate-900">
              Add Treatment
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="bg-white/90">
            <CardHeader>
              <CardTitle className="text-slate-900">Pet Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-600">
              <div className="flex justify-between text-slate-500">
                <span>Species</span>
                <span className="capitalize font-medium text-slate-900">{pet.species}</span>
              </div>
              {pet.breed && (
                <div className="flex justify-between text-slate-500">
                  <span>Breed</span>
                  <span className="font-medium text-slate-900">{pet.breed}</span>
                </div>
              )}
              {pet.dob && (
                <div className="flex justify-between text-slate-500">
                  <span>Date of Birth</span>
                  <span className="font-medium text-slate-900">{formatDate(pet.dob)}</span>
                </div>
              )}
              {pet.gender && (
                <div className="flex justify-between text-slate-500">
                  <span>Gender</span>
                  <span className="capitalize font-medium text-slate-900">{pet.gender}</span>
                </div>
              )}
              {pet.weight && (
                <div className="flex justify-between text-slate-500">
                  <span>Weight</span>
                  <span className="font-medium text-slate-900">{pet.weight} kg</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-white/90">
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-slate-900">Recent Vaccinations</CardTitle>
              <Link href="/dashboard/vaccinations" className="text-sm text-indigo-600 hover:underline">
                View all
              </Link>
            </CardHeader>
            <CardContent>
              {vaccinationsLoading ? (
                <p className="text-slate-500 text-center py-6">Loading vaccinations...</p>
              ) : vaccinationsError ? (
                <p className="text-red-600 text-center py-6">{vaccinationsError}</p>
              ) : vaccinations.length === 0 ? (
                <p className="text-slate-500 text-center py-6">No vaccinations recorded yet</p>
              ) : (
                <div className="space-y-4">
                  {vaccinations.slice(0, 5).map((record) => (
                    <div key={record.recordId} className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
                      <div className="flex justify-between text-sm text-indigo-900">
                        <span>{formatDate(record.dateAdministered)}</span>
                        {record.vaccine?.vaccineName && <span>{record.vaccine.vaccineName}</span>}
                      </div>
                      {record.batchNumber && (
                        <p className="text-sm text-slate-600 mt-2">
                          Batch #{record.batchNumber}
                        </p>
                      )}
                      {record.notes && (
                        <p className="text-sm text-slate-600 mt-1">
                          {record.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white/90">
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="text-slate-900">Recent Treatments</CardTitle>
              <Link href="/dashboard/treatments" className="text-sm text-indigo-600 hover:underline">
                View all
              </Link>
            </CardHeader>
            <CardContent>
              {treatmentsLoading ? (
                <p className="text-slate-500 text-center py-6">Loading treatments...</p>
              ) : treatmentsError ? (
                <p className="text-red-600 text-center py-6">{treatmentsError}</p>
              ) : treatments.length === 0 ? (
                <p className="text-slate-500 text-center py-6">No treatments recorded yet</p>
              ) : (
                <div className="space-y-4">
                  {treatments.slice(0, 5).map((record) => (
                    <div key={record.treatmentId} className="rounded-2xl border border-purple-100 bg-purple-50/70 p-4">
                      <div className="flex justify-between text-sm text-purple-900">
                        <span>{formatDate(record.treatmentDate)}</span>
                        {record.diagnosis && <span>{record.diagnosis}</span>}
                      </div>
                      {record.treatment && (
                        <p className="text-sm text-slate-600 mt-2">
                          {record.treatment}
                        </p>
                      )}
                      {record.medication && (
                        <p className="text-sm text-slate-600 mt-1">
                          Medication: {record.medication}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}