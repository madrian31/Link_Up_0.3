import { useCallback, useEffect, useState } from 'react'
import type { CalendarEvent, CalendarEventInput } from '../types/calendar'
import {
  addCalendarEvent,
  getCalendarEvents,
  updateCalendarEvents,deleteCalendarEvents,
} from '../services/calendarServices'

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

export default function useAddEvents() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const handleAddEvent = useCallback(async (event: CalendarEventInput) => {
    setSaving(true)
    setError(null)
    try {
      await addCalendarEvent(event)
    } catch (err) {
      console.error('Error adding calendar event:', err)
      setError(err as Error)
      throw err
    } finally {
      setSaving(false)
    }
  }, [])

  return { saving, error, handleAddEvent }
}

export function useUpdateEvent() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const handleUpdateEvent = useCallback(
    async (id: string, payload: Partial<CalendarEventInput>) => {
      setSaving(true)
      setError(null)
      try {
        await updateCalendarEvents(id, payload)
      } catch (err) {
        console.error('Error updating calendar event:', err)
        setError(err as Error)
        throw err
      } finally {
        setSaving(false)
      }
    },
    []
  )

  return { saving, error, handleUpdateEvent }
}

export function useDeleteEvent() {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const handleDeleteEvent = useCallback(async (id: string) => {
    setDeleting(true)
    setError(null)
    try {
      await deleteCalendarEvents(id)
    } catch (err) {
      console.error('Error deleting calendar event:', err)
      setError(err as Error)
      throw err
    } finally {
      setDeleting(false)
    }
  }, [])

  return { deleting, error, handleDeleteEvent }
}