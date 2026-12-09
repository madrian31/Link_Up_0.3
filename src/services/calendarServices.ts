import {CalendarEvent,CalendarEventInput } from '../types/calendar';

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  where,
  query,Timestamp, 
  deleteDoc
} from 'firebase/firestore'
import type { QuerySnapshot } from 'firebase/firestore'

import { db } from '../firebase/firebase'

const COLLECTION = 'CalendarEvents' 

function mapCalendarEvents(querySnapshot: QuerySnapshot): CalendarEvent[] {
  return querySnapshot.docs.map(
    (eventDoc) => ({ id: eventDoc.id, ...eventDoc.data() }) as CalendarEvent
  )
}

export async function getCalendarEvents(): Promise<CalendarEvent[]> {
  const querySnapshot = await getDocs(collection(db, COLLECTION))
  return mapCalendarEvents(querySnapshot)
}

export async function addCalendarEvent(
  data: CalendarEventInput
): Promise<CalendarEvent> {
  const createdAt = Timestamp.now()
  const docRef = await addDoc(collection(db, COLLECTION), { ...data, createdAt })
  return { id: docRef.id, ...data, createdAt }
}

export async function updateCalendarEvents(id:string,payload:Partial<CalendarEventInput>):Promise<void>{

  await updateDoc(doc(db,COLLECTION,id),{
    ...payload,
    updatedAt:Timestamp.now(),
  })
}

export async function deleteCalendarEvents(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id))
}