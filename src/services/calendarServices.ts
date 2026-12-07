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

export async function getCalendarEvents(): Promise<CalendarEvent[]> {
  const querySnapshot = await getDocs(collection(db, COLLECTION))
  const events: CalendarEvent[] = []
  querySnapshot.forEach((doc) => {
    events.push({ id: doc.id, ...doc.data() } as CalendarEvent)
  })
  return events
}