'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePetContext } from '@/contexts/pet-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTreatments } from '@/hooks/useTreatments'

export default function NewTreatmentPage() {
  const [formData, setFormData] = useState({
    petId: '',
    treatmentDate: '',
    diagnosis: '',
    treatment: '',
    medication: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { pets } = usePetContext()
  const { createTreatment } = useTreatments()
  const router = useRouter()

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
      await createTreatment(formData)
      router.push('/dashboard/treatments')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to record treatment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Add Treatment</CardTitle>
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
              <label htmlFor="treatmentDate" className="block text-sm font-medium text-gray-700 mb-1">
                Treatment Date *
              </label>
              <Input
                id="treatmentDate"
                name="treatmentDate"
                type="date"
                value={formData.treatmentDate}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="diagnosis" className="block text-sm font-medium text-gray-700 mb-1">
                Diagnosis
              </label>
              <Input
                id="diagnosis"
                name="diagnosis"
                value={formData.diagnosis}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="treatment" className="block text-sm font-medium text-gray-700 mb-1">
                Treatment
              </label>
              <textarea
                id="treatment"
                name="treatment"
                rows={3}
                value={formData.treatment}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="medication" className="block text-sm font-medium text-gray-700 mb-1">
                Medication
              </label>
              <textarea
                id="medication"
                name="medication"
                rows={2}
                value={formData.medication}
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
                {loading ? 'Adding...' : 'Add Treatment'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}