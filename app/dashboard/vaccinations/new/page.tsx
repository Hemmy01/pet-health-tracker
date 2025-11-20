'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePetContext } from '@/contexts/pet-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useVaccinations } from '@/hooks/useVaccinations'
import { database } from '@/lib/database'

export default function NewVaccinationPage() {
  const [formData, setFormData] = useState({
    petId: '',
    vaccineId: '',
    dateAdministered: '',
    batchNumber: '',
    notes: ''
  })
  const [vaccines, setVaccines] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { pets } = usePetContext()
  const { createVaccination } = useVaccinations()
  const router = useRouter()

  useEffect(() => {
    loadVaccines()
  }, [])

  const loadVaccines = async () => {
    try {
      const vaccineData = await database.vaccines.getVaccines()
      setVaccines(vaccineData)
    } catch (err) {
      setError('Failed to load vaccines')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await createVaccination(formData)
      router.push('/dashboard/vaccinations')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record vaccination')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Record Vaccination</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            
            <div>
              <label htmlFor="petId" className="block text-sm font-medium text-gray-700 mb-1">
                Pet *
              </label>
              <select
                id="petId"
                name="petId"
                value={formData.petId}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">Select Pet</option>
                {pets.map(pet => (
                  <option key={pet.petId} value={pet.petId}>
                    {pet.name} ({pet.species})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="vaccineId" className="block text-sm font-medium text-gray-700 mb-1">
                Vaccine *
              </label>
              <select
                id="vaccineId"
                name="vaccineId"
                value={formData.vaccineId}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">Select Vaccine</option>
                {vaccines.map(vaccine => (
                  <option key={vaccine.vaccineId} value={vaccine.vaccineId}>
                    {vaccine.vaccineName} ({vaccine.manufacturer})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dateAdministered" className="block text-sm font-medium text-gray-700 mb-1">
                Date Administered *
              </label>
              <Input
                id="dateAdministered"
                name="dateAdministered"
                type="date"
                value={formData.dateAdministered}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="batchNumber" className="block text-sm font-medium text-gray-700 mb-1">
                Batch Number
              </label>
              <Input
                id="batchNumber"
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Recording...' : 'Record Vaccination'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}