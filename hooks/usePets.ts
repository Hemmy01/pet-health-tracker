import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { database } from '@/lib/database'
import { Pet } from '@/types'

export function usePets() {
  const [pets, setPets] = useState<Pet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      loadPets()
    }
  }, [user])

  const loadPets = async () => {
    try {
      setLoading(true)
      const data = await database.pets.getPets(user!.id)
      setPets(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load pets')
    } finally {
      setLoading(false)
    }
  }

  const createPet = async (petData: Omit<Pet, 'petId' | 'createdAt'>) => {
    try {
      const newPet = await database.pets.createPet(petData)
      setPets(prev => [newPet, ...prev])
      return newPet
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to create pet')
    }
  }

  const updatePet = async (petId: string, updates: Partial<Pet>) => {
    try {
      const updatedPet = await database.pets.updatePet(petId, updates)
      setPets(prev => prev.map(pet => pet.petId === petId ? updatedPet : pet))
      return updatedPet
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to update pet')
    }
  }

  const deletePet = async (petId: string) => {
    try {
      await database.pets.deletePet(petId)
      setPets(prev => prev.filter(pet => pet.petId !== petId))
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to delete pet')
    }
  }

  return {
    pets,
    loading,
    error,
    createPet,
    updatePet,
    deletePet,
    refreshPets: loadPets,
  }
}