import { useState, useMemo } from 'react'
import { useMembers } from '../../hooks/useMembers'
import useAttendance from '../../hooks/useAttendance'

import SearchFilter from '../Members/SearchFilter'

import getSundaysPerMonth from '../../utils/getSundaysPerMonth'
import { toDateKey, formatDate } from '../../utils/date'

import MonthNavigation from "../MonthNavigator";

import './AttendanceReportTable.css'


export default function AttendanceReportTable(){

    const { members } = useMembers()
    const { attendanceRecords, handleAttendanceChange, loading } = useAttendance()
    const [search, setSearch] = useState('')
    const [currentMonth, setCurrentMonth] = useState(new Date())
    const [year] = useState(new Date().getFullYear()) 
    
    const MONTHS = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ]

    const sundaysByMonth = useMemo(
        () => MONTHS.map((_, monthIndex) => getSundaysPerMonth(year, monthIndex)),
        [year]
    )

    const statusMap = useMemo(() => {
        const map = new Map()
        attendanceRecords.forEach((r) => {
            map.set(`${r.memberId}_${r.date}`, r.status)
        })
        return map
    }, [attendanceRecords])
    
    if (loading) return <p>Loading attendance...</p>

    return(
        <div>
             <div className="member-table-wrapper">
                <table className="member-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            {MONTHS.map((month) => (
                                <th key={month}>{month}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {members.map((member) => (
                            <tr key={member.id}>
                                <td>{member.lastName}, {member.firstName} {member.middleName}</td>

                                {MONTHS.map((month, monthIndex) => {
                                    const monthSundays = sundaysByMonth[monthIndex]
                                    const attended = monthSundays.filter(
                                        (sunday) =>
                                            statusMap.get(`${member.id}_${toDateKey(sunday)}`) === 'Present'
                                    ).length

                                    return (
                                        <td key={month}>
                                            {attended}/{monthSundays.length}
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