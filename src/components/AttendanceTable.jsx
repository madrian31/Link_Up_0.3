import {getMembers} from '../services/members'
import {useSearch} from '../hooks/useSearch'
import {useEffect, useState} from 'react'

import SearchFilter from './SearchFilter'

import './MembersTable.css'
import './SearchFilter.css'

const MEMBER_SEARCH_FIELDS = ['firstName', 'middleName', 'lastName']

export default function AttendanceTable() {

    const [members, setMembers] = useState([])
    const [loading, setLoading] = useState(true)
     const {search, setSearch, results: filteredMembers} = useSearch(members, MEMBER_SEARCH_FIELDS)


    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const membersData = await getMembers()
                setMembers(membersData)
            } catch (error) {
                console.error('Error fetching members:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchMembers()
    }, [])

    if (loading) {
        return <div className="member-list-status">Loading members...</div>
    }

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
                            <th>First Name</th>
                            <th>Middle Name</th>
                            <th>Last Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.map((member) => (
                            <tr key={member.id}>
                                <td>{member.firstName}</td>
                                <td>{member.middleName}</td>
                                <td>{member.lastName}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
      
    </div>
  );
}