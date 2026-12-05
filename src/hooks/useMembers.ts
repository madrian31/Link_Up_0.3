import { useEffect, useState } from 'react'
import { getMembers } from '../services/members'
import type { Member } from '../types/types'

export function useMembers(isArchived: boolean = false) {
    const [members, setMembers] = useState<Member[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const membersData = await getMembers(isArchived)
                setMembers(membersData as Member[])
            } catch (error) {
                console.error('Error fetching members:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchMembers()
    }, [isArchived])

    return { members, loading }
}