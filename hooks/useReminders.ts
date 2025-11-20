import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { database } from '@/lib/database'
import { Reminder, Pet } from '@/types'

export function useReminders() {
  const [reminders, setReminders] = useState<(Reminder & { pet?: Pet })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      loadReminders()
    }
  }, [user])

  const loadReminders = async () => {
    try {
      setLoading(true)
      const data = await database.reminders.getReminders(user!.id)
      setReminders(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load reminders')
    } finally {
      setLoading(false)
    }
  }

  const createReminder = async (reminderData: Omit<Reminder, 'reminderId' | 'createdAt'>) => {
    try {
      const newReminder = await database.reminders.createReminder(reminderData)
      setReminders(prev => [newReminder, ...prev])
      return newReminder
    } catch (err) {
      throw err instanceof Error ? err : new Error('Failed to create reminder')
    }
  }

  return {
    reminders,
    loading,
    error,
    createReminder,
    refreshReminders: loadReminders,
  }
}