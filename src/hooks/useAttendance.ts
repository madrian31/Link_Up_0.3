import { AttendanceRecord } from '../types/attendance'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
    getAllAttendanceRecords,
    addAttendanceRecord,
    updateAttendanceRecord,
} from '../services/attendanceService'

type AttendanceStatus = 'Present' | 'Absent'

export default function useAttendance() {
    const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<Error | null>(null)

    useEffect(() => {
        let cancelled = false

        const fetchAttendanceRecords = async () => {
            try {
                const records = await getAllAttendanceRecords()
                if (!cancelled) setAttendanceRecords(records)
            } catch (err) {
                console.error('Error fetching attendance records:', err)
                if (!cancelled) setError(err as Error)
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        fetchAttendanceRecords()
        return () => { cancelled = true }
    }, [])

    const pending = useRef(new Set<string>())

    const handleAttendanceChange = useCallback(
        async (memberId: string, date: string, status: AttendanceStatus) => {
            const key = `${memberId}-${date}`
            if (pending.current.has(key)) return // may sine-save pa
            pending.current.add(key)
            setError(null)

            const existing = attendanceRecords.find(
                r => r.memberId === memberId && r.date === date
            )
            const tempId = `temp-${key}`

            // optimistic update
            setAttendanceRecords(prev =>
                existing
                    ? prev.map(r => (r.id === existing.id ? { ...r, status } : r))
                    : [...prev, { id: tempId, memberId, date, status }]
            )

            try {
                if (existing) {
                    await updateAttendanceRecord(existing.id, { status })
                } else {
                    const created = await addAttendanceRecord({ memberId, date, status })
                    setAttendanceRecords(prev =>
                        prev.map(r => (r.id === tempId ? created : r))
                    )
                }
            } catch (err) {
                console.error('Error updating attendance record:', err)
                // yung record lang na nag-fail ang ibabalik
                setAttendanceRecords(prev =>
                    existing
                        ? prev.map(r => (r.id === existing.id ? existing : r))
                        : prev.filter(r => r.id !== tempId)
                )
                setError(err as Error)
                throw err
            } finally {
                pending.current.delete(key)
            }
        },
        [attendanceRecords]
    )

    return { attendanceRecords, handleAttendanceChange, loading, error }
}