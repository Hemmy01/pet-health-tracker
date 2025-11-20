import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

// Database types based on our snake_case schema
export type Database = {
  public: {
    Tables: {
      pet_owner: {
        Row: {
          owner_id: string
          first_name: string
          last_name: string
          email: string
          phone: string | null
          address: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          owner_id?: string
          first_name: string
          last_name: string
          email: string
          phone?: string | null
          address?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          owner_id?: string
          first_name?: string
          last_name?: string
          email?: string
          phone?: string | null
          address?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      pet: {
        Row: {
          pet_id: string
          owner_id: string
          name: string
          species: string
          breed: string | null
          dob: string | null
          gender: string | null
          weight: number | null
          created_at: string
        }
        Insert: {
          pet_id?: string
          owner_id: string
          name: string
          species: string
          breed?: string | null
          dob?: string | null
          gender?: string | null
          weight?: number | null
          created_at?: string
        }
        Update: {
          pet_id?: string
          owner_id?: string
          name?: string
          species?: string
          breed?: string | null
          dob?: string | null
          gender?: string | null
          weight?: number | null
          created_at?: string
        }
      }
      vaccine: {
        Row: {
          vaccine_id: string
          vaccine_name: string
          manufacturer: string | null
          description: string | null
          validity_period: number | null
          dosage: string | null
          created_at: string
        }
        Insert: {
          vaccine_id?: string
          vaccine_name: string
          manufacturer?: string | null
          description?: string | null
          validity_period?: number | null
          dosage?: string | null
          created_at?: string
        }
        Update: {
          vaccine_id?: string
          vaccine_name?: string
          manufacturer?: string | null
          description?: string | null
          validity_period?: number | null
          dosage?: string | null
          created_at?: string
        }
      }
      vaccination_record: {
        Row: {
          record_id: string
          pet_id: string
          vaccine_id: string
          vet_id: string | null
          date_administered: string
          batch_number: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          record_id?: string
          pet_id: string
          vaccine_id: string
          vet_id?: string | null
          date_administered: string
          batch_number?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          record_id?: string
          pet_id?: string
          vaccine_id?: string
          vet_id?: string | null
          date_administered?: string
          batch_number?: string | null
          notes?: string | null
          created_at?: string
        }
      }
      treatment_record: {
        Row: {
          treatment_id: string
          pet_id: string
          vet_id: string | null
          treatment_date: string
          diagnosis: string | null
          treatment: string | null
          medication: string | null
          created_at: string
        }
        Insert: {
          treatment_id?: string
          pet_id: string
          vet_id?: string | null
          treatment_date: string
          diagnosis?: string | null
          treatment?: string | null
          medication?: string | null
          created_at?: string
        }
        Update: {
          treatment_id?: string
          pet_id?: string
          vet_id?: string | null
          treatment_date?: string
          diagnosis?: string | null
          treatment?: string | null
          medication?: string | null
          created_at?: string
        }
      }
      reminder: {
        Row: {
          reminder_id: string
          pet_id: string
          owner_id: string
          reminder_date: string
          reminder_type: string
          message: string | null
          status: string
          created_at: string
        }
        Insert: {
          reminder_id?: string
          pet_id: string
          owner_id: string
          reminder_date: string
          reminder_type: string
          message?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          reminder_id?: string
          pet_id?: string
          owner_id?: string
          reminder_date?: string
          reminder_type?: string
          message?: string | null
          status?: string
          created_at?: string
        }
      }
      veterinarian: {
        Row: {
          vet_id: string
          first_name: string
          last_name: string
          license_number: string
          specialization: string | null
          email: string
          phone: string | null
          clinic_id: string | null
          created_at: string
        }
        Insert: {
          vet_id?: string
          first_name: string
          last_name: string
          license_number: string
          specialization?: string | null
          email: string
          phone?: string | null
          clinic_id?: string | null
          created_at?: string
        }
        Update: {
          vet_id?: string
          first_name?: string
          last_name?: string
          license_number?: string
          specialization?: string | null
          email?: string
          phone?: string | null
          clinic_id?: string | null
          created_at?: string
        }
      }
      clinic: {
        Row: {
          clinic_id: string
          clinic_name: string
          address: string | null
          phone: string | null
          email: string | null
          operating_hours: string | null
          created_at: string
        }
        Insert: {
          clinic_id?: string
          clinic_name: string
          address?: string | null
          phone?: string | null
          email?: string | null
          operating_hours?: string | null
          created_at?: string
        }
        Update: {
          clinic_id?: string
          clinic_name?: string
          address?: string | null
          phone?: string | null
          email?: string | null
          operating_hours?: string | null
          created_at?: string
        }
      }
    }
  }
}

// TypeScript interfaces (camelCase for frontend)
export interface PetOwner {
  ownerId: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  createdAt: string
  updatedAt: string
}

export interface Pet {
  petId: string
  ownerId: string
  name: string
  species: string
  breed?: string
  dob?: string
  gender?: string
  weight?: number
  createdAt: string
}

export interface Vaccine {
  vaccineId: string
  vaccineName: string
  manufacturer?: string
  description?: string
  validityPeriod: number
  dosage?: string
  createdAt: string
}

export interface VaccinationRecord {
  recordId: string
  petId: string
  vaccineId: string  // Make sure it's vaccineId, not vaccinedId
  vetId?: string
  dateAdministered: string
  batchNumber?: string
  notes?: string
  createdAt: string
  vaccine?: Vaccine
}

export interface TreatmentRecord {
  treatmentId: string
  petId: string
  vetId?: string
  treatmentDate: string
  diagnosis?: string
  treatment?: string
  medication?: string
  createdAt: string
}

export interface Reminder {
  reminderId: string
  petId: string
  ownerId: string
  reminderDate: string
  reminderType: 'vaccination' | 'checkup' | 'medication'
  message?: string
  status: 'pending' | 'sent' | 'cancelled'
  createdAt: string
  pet?: Pet // Changed from Pet to pet to match the query
}

export interface Veterinarian {
  vetId: string
  firstName: string
  lastName: string
  licenseNumber: string
  specialization?: string
  email: string
  phone?: string
  clinicId?: string
  createdAt: string
}

export interface Clinic {
  clinicId: string
  clinicName: string
  address?: string
  phone?: string
  email?: string
  operatingHours?: string
  createdAt: string
}