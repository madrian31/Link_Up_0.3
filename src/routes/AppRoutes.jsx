import { Navigate, Route, Routes } from "react-router-dom";
import App from "../App.jsx";

import Calendar from "../pages/calendar/Calendar.tsx";

import Dashboard from "../pages/dashboard/Dashboard.tsx";

import Tithes from "../pages/finance/Tithes.tsx"

import MembersAttendance from "../pages/attendance/MembersAttendance.tsx";
import MembersAttendanceReport from "../pages/attendance/MembersAttendanceReport.tsx";

import MembersForm from "../pages/members/MembersForm.tsx";
import MembersList from "../pages/members/MembersList.tsx";
import MembersArchives from "../pages/members/MembersArchives.tsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="calendar/Calendar" element={<Calendar />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="finance/Tithes" element={<Tithes/>} />
        <Route path="members/MembersList" element={<MembersList />} />
        <Route path="members/MembersForm" element={<MembersForm />} />
        <Route path="members/MembersForm/:id" element={<MembersForm />} />
        <Route path="members/MembersArchives" element={<MembersArchives />} />
        <Route path="attendance/MembersAttendance" element={<MembersAttendance />} />
        <Route path="attendance/MembersAttendanceReport" element={<MembersAttendanceReport/>}/>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}