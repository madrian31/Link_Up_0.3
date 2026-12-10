import AttendanceBarChart from "../../components/Attendance/AttendanceBarChart";
import AttendanceReportTable from "../../components/Attendance/AttendanceReportTable";

export default function MembersAttendanceReport() {
    return (
        <div>
            <h1>Attendance Report</h1>
            <AttendanceBarChart />
            <AttendanceReportTable />
        </div>
    );
}