import { z } from 'zod'

export const petSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  species: z.string().min(1, 'Species is required'),
  breed: z.string().optional(),
  dob: z.string().optional(),
  gender: z.string().optional(),
  weight: z.number().positive('Weight must be positive').optional(),
})

export const vaccinationSchema = z.object({
  petId: z.string().min(1, 'Pet is required'),
  vaccineId: z.string().min(1, 'Vaccine is required'),
  dateAdministered: z.string().min(1, 'Date is required'),
  batchNumber: z.string().optional(),
  notes: z.string().optional(),
})

export const treatmentSchema = z.object({
  petId: z.string().min(1, 'Pet is required'),
  treatmentDate: z.string().min(1, 'Date is required'),
  diagnosis: z.string().optional(),
  treatment: z.string().optional(),
  medication: z.string().optional(),
})

export const reminderSchema = z.object({
  petId: z.string().min(1, 'Pet is required'),
  reminderDate: z.string().min(1, 'Date is required'),
  reminderType: z.enum(['vaccination', 'checkup', 'medication']),
  message: z.string().optional(),
})