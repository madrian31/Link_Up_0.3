import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  doc,
  where,
  query,
  Timestamp,
} from 'firebase/firestore'

import { db } from '../firebase/firebase'
import { computeAge } from '../utils/age'

export interface MemberInput {
  firstName: string
  lastName: string
  middleName: string
  suffix: string
  email: string
  address: string
  gender: 'Male' | 'Female'
  phone: string
  birthday: string
  civilStatus: string
  IsArchived?: boolean
}

const MEMBERS = 'Members'

// Shared payload builder: trims strings and computes age
const buildMemberData = (input: MemberInput) => ({
  firstName: input.firstName.trim(),
  lastName: input.lastName.trim(),
  middleName: input.middleName.trim(),
  suffix: input.suffix.trim(),
  civilStatus: input.civilStatus.trim(),
  email: input.email.trim(),
  address: input.address.trim(),
  gender: input.gender,
  phone: input.phone.trim(),
  birthday: input.birthday,
  age: computeAge(input.birthday),
})

export async function getMemberById(id: string) {
  const snapshot = await getDoc(doc(db, MEMBERS, id))
  if (!snapshot.exists()) throw new Error('Member not found')
  return { id: snapshot.id, ...snapshot.data() }
}

export const addMember = (input: MemberInput) =>
  addDoc(collection(db, MEMBERS), {
    ...buildMemberData(input),
    IsArchived: false,
    createdAt: Timestamp.now(),
  })

export const updateMember = (id: string, input: MemberInput) =>
  updateDoc(doc(db, MEMBERS, id), {
    ...buildMemberData(input),
    updatedAt: Timestamp.now(),
  })

export const memberExist = async (
  firstName: string,
  lastName: string,
  birthday: string
) => {
  const q = query(
    collection(db, MEMBERS),
    where('firstName', '==', firstName.trim()),
    where('lastName', '==', lastName.trim()),
    where('birthday', '==', birthday)
  )
  const snapshot = await getDocs(q)
  return !snapshot.empty
}

export async function getMembers(isArchived: boolean) {

  const q = query(collection(db, MEMBERS), where('IsArchived', '==', isArchived))
  const snapshot = await getDocs(q)

  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function archiveMember(id: string) {
  await updateDoc(doc(db, MEMBERS, id), {
    IsArchived: true,
    updatedAt: Timestamp.now(),
  })
}

export async function unarchiveMember(id: string) {
  await updateDoc(doc(db, MEMBERS, id), {
    IsArchived: false,
    updatedAt: Timestamp.now(),
  })
}