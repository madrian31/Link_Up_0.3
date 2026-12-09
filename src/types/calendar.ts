import type {Timestamp} from 'firebase/firestore';

export interface CalendarEvent {
  id: string;
  name: string;
  date: string; // Format: YYYY-MM-DD
  category: string;
  location: string;
  budget: string;
  startTime: string; // Format: HH:mm
  endTime: string; // Format: HH:mm
  createdAt: Timestamp;
}

export type CalendarEventInput = Omit<CalendarEvent, 'id' | 'createdAt'>;