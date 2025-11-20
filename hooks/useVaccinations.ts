import { useState, useEffect } from 'react'
import { database } from '@/lib/database'
import { VaccinationRecord, Vaccine } from '@/types'

export function useVaccinations(petId?: string) {
  const [vaccinations, setVaccinations] = useState<(VaccinationRecord & { vaccine?: Vaccine })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (petId) {
      loadVaccinations()
    }
  }, [petId])

  const loadVaccinations = async () => {
    if (!petId) return
    
    try {
      setLoading(true)
      const data = await database.vaccinations.getVaccinations(petId)
      setVaccinations(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vaccinations')
    } finally {
      setLoading(false)
    }
  }

  const createVaccination = async (vaccinationData: Omit<VaccinationRecord, 'recordId' | 'createdAt'>) => {
    try {
      const newVaccination = await database.vaccinations.createVaccination(vaccinationData)
      setVaccinations(prev => [newVaccination, ...prev])
      return newVaccination
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to create vaccination record')
    }
  }

  return {
    vaccinations,
    loading,
    error,
    createVaccination,
    refreshVaccinations: loadVaccinations,
  }
}