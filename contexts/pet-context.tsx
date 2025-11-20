'use client'

import React, { createContext, useContext, ReactNode } from 'react'
import { usePets } from '@/hooks/usePets'

interface PetContextType {
  pets: any[]
  loading: boolean
  error: string | null
  createPet: (petData: any) => Promise<any>
  updatePet: (petId: string, updates: any) => Promise<any>
  deletePet: (petId: string) => Promise<void>
  refreshPets: () => void
}

const PetContext = createContext<PetContextType | undefined>(undefined)

export function PetProvider({ children }: { children: ReactNode }) {
  const petData = usePets()

  return (
    <PetContext.Provider value={petData}>
      {children}
    </PetContext.Provider>
  )
}

export function usePetContext() {
  const context = useContext(PetContext)
  if (context === undefined) {
    throw new Error('usePetContext must be used within a PetProvider')
  }
  return context
}