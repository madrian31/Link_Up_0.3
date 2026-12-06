import { useCallback, useEffect, useState } from 'react'
import { getMembers, archiveMember as archiveMemberService, unarchiveMember as unarchiveMemberService } from '../services/membersService'
import type { Member } from '../types/types'

export function useMembers(isArchived: boolean = false) {
    const [members, setMembers] = useState<Member[]>([])
    const [loading, setLoading] = useState(true)

    const fetchMembers = useCallback(async () => {
        setLoading(true)
        try {
            const membersData = await getMembers(isArchived)
            setMembers(membersData as Member[])
        } catch (error) {
            console.error('Error fetching members:', error)
        } finally {
            setLoading(false)
        }
    }, [isArchived])

    useEffect(() => {
        fetchMembers()
    }, [fetchMembers])

    return { members, loading, refetch: fetchMembers }
}

export function useArchiveMember() {
    const [loading, setLoading] = useState(false)

    const run = async (service: (id: string) => Promise<void>, id: string) => {
        setLoading(true)
        try {
            await service(id)
            return true
        } catch (error) {
            console.error('Error archiving/unarchiving member:', error)
            return false
        } finally {
            setLoading(false)
        }
    }

    const archiveMember = (id: string) => run(archiveMemberService, id)
    const unarchiveMember = (id: string) => run(unarchiveMemberService, id)

    return { loading, archiveMember, unarchiveMember }
}