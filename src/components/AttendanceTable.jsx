import {useState} from 'react'
import { useMembers } from '../hooks/useMembers'

import SearchFilter from './SearchFilter'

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
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map((member) => (
                            <tr key={member.id}>
                                <td>{member.lastName}, {member.firstName} {member.middleName}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
      
    </div>
  );
}