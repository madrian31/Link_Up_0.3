import {CalendarEvent,CalendarEventInput } from '../types/calendar';

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  where,
  query,Timestamp 
} from 'firebase/firestore'

import { db } from '../firebase/firebase'

const COLLECTION = 'CalendarEvents' 

export async function addCalendarEvent(
  data: CalendarEventInput
): Promise<CalendarEvent> {
  const createdAt = Timestamp.now()
  const docRef = await addDoc(collection(db, COLLECTION), { ...data, createdAt })
  return { id: docRef.id, ...data, createdAt }
}