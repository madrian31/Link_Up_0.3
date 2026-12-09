import { useCallback, useEffect, useState } from 'react'
import type { CalendarEvent, CalendarEventInput } from '../types/calendar'
import { addCalendarEvent, getCalendarEvents } from '../services/calendarServices'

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

export function useGetEvents() {
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchEvents = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const events = await getCalendarEvents()
      setCalendarEvents(events)
    } catch (err) {
      console.error('Error fetching calendar events:', err)
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchEvents()
  }, [fetchEvents])

  return { calendarEvents, loading, error, fetchEvents }
}