import { useCallback, useState } from 'react'
import type { CalendarEventCategoryInput } from '../types/category'
import { addCategory } from '../services/categoryService'

export default function useAddCategory() {
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<Error | null>(null)

    const handleAddCategory = useCallback(async (category: CalendarEventCategoryInput) => {
        setSaving(true)
        setError(null)
        try {
            await addCategory(category)
        } catch (err) {
            console.error('Error adding category:', err)
            setError(err as Error)
            throw err
        } finally {
            setSaving(false)
        }
    }, [])

    return { saving, error, handleAddCategory }
}