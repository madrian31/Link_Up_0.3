export interface AttendanceRecord {
  id: string;
  memberId: string;
  date: string; // Format: YYYY-MM-DD
  status: 'Present' | 'Absent';
}