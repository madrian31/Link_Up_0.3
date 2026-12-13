import { CalendarEventCategoryTypes } from '../types/category'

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

const COLLECTION = 'CalendarEventCategory'

export async function addCategory(data: Omit<CalendarEventCategoryTypes, 'id'>):Promise<CalendarEventCategoryTypes>{
    const docRef = await addDoc(collection(db,COLLECTION),data)
    return{id:docRef.id, ...data}
}