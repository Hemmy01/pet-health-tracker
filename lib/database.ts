import { Clinic, supabase } from './supabase'
import { Pet, VaccinationRecord, TreatmentRecord, Reminder, PetOwner, Vaccine } from './supabase'

// Helper function to convert snake_case to camelCase
function toCamelCase(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map(toCamelCase)
  } else if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((acc, key) => {
      const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())
      acc[camelKey] = toCamelCase(obj[key])
      return acc
    }, {} as any)
  }
  return obj
}

// Helper function to convert camelCase to snake_case
function toSnakeCase(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map(toSnakeCase)
  } else if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((acc, key) => {
      let snakeKey: string
      
      // Handle common cases that might cause issues
      const specialCases: { [key: string]: string } = {
        ownerId: 'owner_id',
        petId: 'pet_id',
        vetId: 'vet_id',
        vaccineId: 'vaccine_id',
        recordId: 'record_id',
        treatmentId: 'treatment_id',
        reminderId: 'reminder_id',
        clinicId: 'clinic_id',
        adminId: 'admin_id',
        reportId: 'report_id',
        firstName: 'first_name',
        lastName: 'last_name',
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        vaccineName: 'vaccine_name',
        validityPeriod: 'validity_period',
        dateAdministered: 'date_administered',
        batchNumber: 'batch_number',
        treatmentDate: 'treatment_date',
        clinicName: 'clinic_name',
        operatingHours: 'operating_hours',
        licenseNumber: 'license_number',
      }
      
      snakeKey = specialCases[key] || key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`)
      acc[snakeKey] = toSnakeCase(obj[key])
      return acc
    }, {} as any)
  }
  return obj
}

export const database = {
  // Pet operations
  pets: {
    async getPets(ownerId: string) {
      const { data, error } = await supabase
        .from('pet')
        .select('*')
        .eq('owner_id', ownerId)
        .order('created_at', { ascending: false })

      if (error) throw error
      return toCamelCase(data) as Pet[]
    },

    async getPet(petId: string) {
      const { data, error } = await supabase
        .from('pet')
        .select('*')
        .eq('pet_id', petId)
        .single()

      if (error) throw error
      return toCamelCase(data) as Pet
    },

    async createPet(pet: Omit<Pet, 'petId' | 'createdAt'>) {
      const snakeCasePet = toSnakeCase(pet)
      console.log('Creating pet with data:', snakeCasePet)
      
      const { data, error } = await supabase
        .from('pet')
        .insert([snakeCasePet])
        .select()
        .single()

      if (error) {
        console.error('Error creating pet:', error)
        throw error
      }
      return toCamelCase(data) as Pet
    },

    async updatePet(petId: string, updates: Partial<Pet>) {
      const snakeCaseUpdates = toSnakeCase(updates)
      const { data, error } = await supabase
        .from('pet')
        .update(snakeCaseUpdates)
        .eq('pet_id', petId)
        .select()
        .single()

      if (error) throw error
      return toCamelCase(data) as Pet
    },

    async deletePet(petId: string) {
      const { error } = await supabase
        .from('pet')
        .delete()
        .eq('pet_id', petId)

      if (error) throw error
    }
  },

  // Pet Owner operations
  petOwners: {
    async getPetOwner(ownerId: string) {
      const { data, error } = await supabase
        .from('pet_owner')
        .select('*')
        .eq('owner_id', ownerId)
        .single()

      if (error) throw error
      return toCamelCase(data) as PetOwner
    },

    async createPetOwner(petOwner: Omit<PetOwner, 'createdAt' | 'updatedAt'>) {
      const snakeCasePetOwner = toSnakeCase(petOwner)
      const { data, error } = await supabase
        .from('pet_owner')
        .insert([snakeCasePetOwner])
        .select()
        .single()

      if (error) throw error
      return toCamelCase(data) as PetOwner
    },

    async updatePetOwner(ownerId: string, updates: Partial<PetOwner>) {
      const snakeCaseUpdates = toSnakeCase(updates)
      const { data, error } = await supabase
        .from('pet_owner')
        .update(snakeCaseUpdates)
        .eq('owner_id', ownerId)
        .select()
        .single()

      if (error) throw error
      return toCamelCase(data) as PetOwner
    }
  },

  // Vaccination operations
  vaccinations: {
    async getVaccinations(petId: string) {
      const { data, error } = await supabase
        .from('vaccination_record')
        .select(`
          *,
          vaccine (*)
        `)
        .eq('pet_id', petId)
        .order('date_administered', { ascending: false })

      if (error) throw error
      
      // Convert to camelCase and ensure consistent property names
      const convertedData = toCamelCase(data) as (VaccinationRecord & { vaccine: Vaccine })[]
      return convertedData
    },

    async createVaccination(vaccination: Omit<VaccinationRecord, 'recordId' | 'createdAt'>) {
      const snakeCaseVaccination = toSnakeCase(vaccination)
      const { data, error } = await supabase
        .from('vaccination_record')
        .insert([snakeCaseVaccination])
        .select()
        .single()

      if (error) throw error
      return toCamelCase(data) as VaccinationRecord
    },

    async getOwnerVaccinations(ownerId: string) {
      const { data, error } = await supabase
        .from('vaccination_record')
        .select(`
          *,
          pet (*),
          vaccine (*)
        `)
        .eq('pet.owner_id', ownerId)
        .order('date_administered', { ascending: false })

      if (error) throw error
      return toCamelCase(data) as (VaccinationRecord & { pet: Pet; vaccine?: Vaccine })[]
    }
  },

  // Treatment operations
  treatments: {
    async getTreatments(petId: string) {
      const { data, error } = await supabase
        .from('treatment_record')
        .select('*')
        .eq('pet_id', petId)
        .order('treatment_date', { ascending: false })

      if (error) throw error
      return toCamelCase(data) as TreatmentRecord[]
    },

    async createTreatment(treatment: Omit<TreatmentRecord, 'treatmentId' | 'createdAt'>) {
      const snakeCaseTreatment = toSnakeCase(treatment)
      const { data, error } = await supabase
        .from('treatment_record')
        .insert([snakeCaseTreatment])
        .select()
        .single()

      if (error) throw error
      return toCamelCase(data) as TreatmentRecord
    },

    async getOwnerTreatments(ownerId: string) {
      const { data, error } = await supabase
        .from('treatment_record')
        .select(`
          *,
          pet (*)
        `)
        .eq('pet.owner_id', ownerId)
        .order('treatment_date', { ascending: false })

      if (error) throw error
      return toCamelCase(data) as (TreatmentRecord & { pet: Pet })[]
    }
  },

  // Reminder operations
  reminders: {
    async getReminders(ownerId: string) {
      const { data, error } = await supabase
        .from('reminder')
        .select(`
          *,
          pet (*)
        `)
        .eq('owner_id', ownerId)
        .order('reminder_date', { ascending: true })

      if (error) throw error
      
      // Convert to camelCase and ensure consistent property names
      const convertedData = toCamelCase(data) as (Reminder & { pet: Pet })[]
      return convertedData
    },

    async createReminder(reminder: Omit<Reminder, 'reminderId' | 'createdAt'>) {
      const snakeCaseReminder = toSnakeCase(reminder)
      const { data, error } = await supabase
        .from('reminder')
        .insert([snakeCaseReminder])
        .select()
        .single()

      if (error) throw error
      return toCamelCase(data) as Reminder
    }
  },

  // Vaccine catalog
  vaccines: {
    async getVaccines() {
      const { data, error } = await supabase
        .from('vaccine')
        .select('*')
        .order('vaccine_name')

      if (error) throw error
      return toCamelCase(data) as Vaccine[]
    }
  },

  // Clinic operations
  clinics: {
    async getClinics() {
      const { data, error } = await supabase
        .from('clinic')
        .select('*')
        .order('clinic_name')

      if (error) throw error
      return toCamelCase(data) as Clinic[]
    }
  }
}