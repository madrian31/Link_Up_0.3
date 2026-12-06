import { AttendanceRecord } from '../types/attendance'

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  where,
  query,
} from 'firebase/firestore'

import { db } from '../firebase/firebase'

const COLLECTION = 'Attendance' // gamitin ang pangalang nasa Firebase console mo

export async function getAllAttendanceRecords(): Promise<AttendanceRecord[]> {
  const snapshot = await getDocs(collection(db, COLLECTION))
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as AttendanceRecord))
}

export async function getAttendanceRecordsByMemberId(memberId: string): Promise<AttendanceRecord[]> {
  const q = query(collection(db, COLLECTION), where('memberId', '==', memberId))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as AttendanceRecord))
}

export async function addAttendanceRecord(
  data: Omit<AttendanceRecord, 'id'>
): Promise<AttendanceRecord> {
  const docRef = await addDoc(collection(db, COLLECTION), data)
  return { id: docRef.id, ...data }
}

export async function updateAttendanceRecord(
  id: string,
  record: Partial<Omit<AttendanceRecord, 'id'>>
): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), record)
}