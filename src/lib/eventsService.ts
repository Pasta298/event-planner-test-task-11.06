import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";
import { CalendarEvent, CalendarEventToForm } from "@/types";

const EVENTS_COLLECTION = "events";

export const eventsService = {
  async createEvent(
    userId: string,
    data: CalendarEventToForm,
  ): Promise<CalendarEvent> {
    const now = new Date().toISOString();
    const docRef = await addDoc(collection(db, EVENTS_COLLECTION), {
      ...data,
      userId,
      createdAt: now,
      updatedAt: now,
    });

    return {
      id: docRef.id,
      userId,
      ...data,
      createdAt: now,
      updatedAt: now,
    };
  },

  async updateEvent(
    eventId: string,
    data: Partial<CalendarEventToForm>,
  ): Promise<void> {
    const eventRef = doc(db, EVENTS_COLLECTION, eventId);
    await updateDoc(eventRef, {
      ...data,
      updatedAt: new Date().toISOString(),
    });
  },

  async deleteEvent(eventId: string): Promise<void> {
    const eventRef = doc(db, EVENTS_COLLECTION, eventId);
    await deleteDoc(eventRef);
  },

  async getUserEvents(userId: string): Promise<CalendarEvent[]> {
    const q = query(
      collection(db, EVENTS_COLLECTION),
      where("userId", "==", userId),
      orderBy("startDate", "asc"),
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as CalendarEvent[];
  },
};
