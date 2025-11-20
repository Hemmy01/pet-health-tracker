import { useState, useEffect } from 'react'
import { database } from '@/lib/database'
import { TreatmentRecord } from '@/types'

export function useTreatments(petId?: string) {
  const [treatments, setTreatments] = useState<TreatmentRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (petId) {
      loadTreatments()
    }
  }, [petId])

  const loadTreatments = async () => {
    if (!petId) return
    
    try {
      setLoading(true)
      const data = await database.treatments.getTreatments(petId)
      setTreatments(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load treatments')
    } finally {
      setLoading(false)
    }
  }

  const createTreatment = async (treatmentData: Omit<TreatmentRecord, 'treatmentId' | 'createdAt'>) => {
    try {
      const newTreatment = await database.treatments.createTreatment(treatmentData)
      setTreatments(prev => [newTreatment, ...prev])
      return newTreatment
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to create treatment record')
    }
  }

  return {
    treatments,
    loading,
    error,
    createTreatment,
    refreshTreatments: loadTreatments,
  }
}