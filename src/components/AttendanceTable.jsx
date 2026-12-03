import { useState, useMemo } from 'react'
import { useMembers } from '../hooks/useMembers'

import SearchFilter from './SearchFilter'

import getSundaysPerMonth from '../utils/getSundaysPerMonth'

import './MembersTable.css'
import './SearchFilter.css'

const MEMBER_SEARCH_FIELDS = ['firstName', 'middleName', 'lastName']

export default function AttendanceTable() {

    const { members} = useMembers()
    const [search, setSearch] = useState('')
    const filteredMembers = members.filter((member) =>
        MEMBER_SEARCH_FIELDS.some((field) =>
            member[field]?.toLowerCase().includes(search.toLowerCase())
        )
    )

    const sundays = useMemo(() => {
        return getSundaysPerMonth(new Date().getFullYear(), new Date().getMonth())
    }, [])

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
                                <th key={sunday.toISOString()}>
                                    {sunday.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map((member) => (
                            <tr key={member.id}>
                                <td>{member.lastName}, {member.firstName} {member.middleName}</td>
                                {sundays.map((sunday) => (
                                    <td key={sunday.toISOString()}>
                                      <input type="radio" name={`attendance-${member.id}`} />
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
      
    </div>
  );
}