import { useState, useMemo } from 'react'
import { useMembers } from '../hooks/useMembers'
import useAttendance from '../hooks/useAttendance'

import SearchFilter from './SearchFilter'

import getSundaysPerMonth from '../utils/getSundaysPerMonth'
import { toDateKey, formatDate } from '../utils/date'

import './MembersTable.css'
import './SearchFilter.css'

const MEMBER_SEARCH_FIELDS = ['firstName', 'middleName', 'lastName']

export default function AttendanceTable() {
    const { members } = useMembers()
    const { attendanceRecords, handleAttendanceChange, loading } = useAttendance()
    const [search, setSearch] = useState('')

    const filteredMembers = members.filter((member) =>
        MEMBER_SEARCH_FIELDS.some((field) =>
            member[field]?.toLowerCase().includes(search.toLowerCase())
        )
    )

    const sundays = useMemo(() => {
        const now = new Date()
        return getSundaysPerMonth(now.getFullYear(), now.getMonth())
    }, [])

    // Lookup: "memberId_date" -> "Present" | "Absent"
    const statusMap = useMemo(() => {
        const map = new Map()
        attendanceRecords.forEach((r) => {
            map.set(`${r.memberId}_${r.date}`, r.status)
        })
        return map
    }, [attendanceRecords])

    const onChange = async (memberId, date, status) => {
        try {
            await handleAttendanceChange(memberId, date, status)
        } catch {
            alert('Hindi na-save ang attendance. Subukan ulit.')
        }
    }

    if (loading) return <p>Loading attendance...</p>

    return (
        <div className="member-list">
            <div className="member-list-header">
                <h2 className="member-list-title">Member List</h2>
                <SearchFilter
                    value={search}
                    onChange={setSearch}
                    placeholder="Search members..."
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
                            {sundays.map((sunday) => (
                                <th key={toDateKey(sunday)}>
                                    {formatDate(toDateKey(sunday))}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map((member) => (
                            <tr key={member.id}>
                                <td>{member.lastName}, {member.firstName} {member.middleName}</td>

                                {sundays.map((sunday) => {
                                    const dateKey = toDateKey(sunday)
                                    const isPresent = statusMap.get(`${member.id}_${dateKey}`) === 'Present'

                                    return (
                                        <td key={dateKey}>
                                            <input
                                                type="radio"
                                                name={`attendance-${member.id}-${dateKey}`}
                                                checked={isPresent}
                                                onChange={() => {}}
                                                onClick={() =>
                                                    onChange(member.id, dateKey, isPresent ? 'Absent' : 'Present')
                                                }
                                            />
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}