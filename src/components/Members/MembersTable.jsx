import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useMembers, useArchiveMember } from '../../hooks/useMembers'
import { useSearch } from '../../hooks/useSearch'

import SearchFilter from './SearchFilter'
import ElipsisMenu from './ElipsisMenu'

import './MembersTable.css'
import './SearchFilter.css'

import { formatDate } from '../../utils/date'

const MEMBER_SEARCH_FIELDS = ['firstName', 'middleName', 'lastName', 'email']

export default function MembersTable({ isArchived = false }) {
    const navigate = useNavigate()
    const { members, loading, refetch } = useMembers(isArchived)
    const { archiveMember, unarchiveMember } = useArchiveMember()
    const [gender, setGender] = useState('')
    const { search, setSearch, results } = useSearch(members, MEMBER_SEARCH_FIELDS)
    

    const filteredMembers = useMemo(
        () => (gender ? results.filter((m) => m.gender === gender) : results),
        [results, gender]
    )

    const handleEdit = (member) => {
        navigate(`/members/MembersForm/${member.id}`)
    }

    const handleArchive = async (member) => {
        const action = isArchived ? 'Unarchive' : 'Archive'
        if (!window.confirm(`${action} ${member.firstName} ${member.lastName}?`)) return

        const ok = isArchived
            ? await unarchiveMember(member.id)
            : await archiveMember(member.id)
        if (ok) refetch()
    }

    if (loading) {
        return <div className="member-list-status">Loading members...</div>
    }

    return (
        <div className="member-list">
            <div className="member-list-header">
                <SearchFilter
                    value={search}
                    onChange={setSearch}
                    placeholder="Search members..."
                    gender={gender}
                    onGenderChange={setGender}
                    showGenderFilter={true}
                />
                <span className="member-list-count">
                    {filteredMembers.length} {filteredMembers.length === 1 ? 'member' : 'members'}
                </span>
            </div>

            <div className="member-table-wrapper">
                <table className="member-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th className="col-email">Email</th>
                            <th>Birthday</th>
                            <th className="col-age">Age</th>
                            <th className="col-actions">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="member-table-empty">
                                    {search || gender
                                        ? 'No members match your search.'
                                        : isArchived
                                            ? 'No archived members.'
                                            : 'No members yet.'}
                                </td>
                            </tr>
                        ) : (
                            filteredMembers.map((member) => (
                                <tr key={member.id}>
                                    <td>{member.lastName}, {member.firstName} {member.middleName}</td>
                                    <td title={member.email}>{member.email}</td>
                                    <td>{formatDate(member.birthday)}</td>
                                    <td className="col-age">{member.age}</td>
                                    <td className="col-actions">
                                        <ElipsisMenu
                                            onEdit={() => handleEdit(member)}
                                            onArchive={() => handleArchive(member)}
                                            isArchived={isArchived}
                                        />
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}