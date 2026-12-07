import { useCallback, useState } from 'react'
import type { CalendarEvent, CalendarEventInput } from '../types/calendar'
import { addCalendarEvent } from '../services/calendarServices'

export default function useAddEvents() {
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const handleAddEvent = useCallback(async (event: CalendarEventInput) => {
    setSaving(true)
    setError(null)
    try {
      const newEvent = await addCalendarEvent(event)
      setCalendarEvents(prev => [...prev, newEvent])
    } catch (err) {
      console.error('Error adding calendar event:', err)
      setError(err as Error)
      throw err 
    } finally {
      setSaving(false)
    }
  }, [])

  return { calendarEvents, saving, error, handleAddEvent }
}