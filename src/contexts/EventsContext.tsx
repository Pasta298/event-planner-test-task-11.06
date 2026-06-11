"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { CalendarEvent, CalendarEventToForm, EventFilters } from "@/types";
import { eventsService } from "@/lib/eventsService";
import { useAuth } from "./AuthContext";

interface EventsContextType {
  events: CalendarEvent[];
  filteredEvents: CalendarEvent[];
  loading: boolean;
  filters: EventFilters;
  setFilters: (filters: EventFilters) => void;
  createEvent: (data: CalendarEventToForm) => Promise<void>;
  updateEvent: (
    id: string,
    data: Partial<CalendarEventToForm>,
  ) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  refreshEvents: () => Promise<void>;
}

const EventsContext = createContext<EventsContextType | null>(null);

export function EventsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<EventFilters>({
    priority: "all",
    search: "",
  });

  const refreshEvents = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await eventsService.getUserEvents(user.uid);
      setEvents(data);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (user) refreshEvents();
    else setEvents([]);
  }, [user, refreshEvents]);

  const filteredEvents = events.filter((event) => {
    const matchesPriority =
      !filters.priority ||
      filters.priority === "all" ||
      event.priority === filters.priority;
    const search = filters.search?.toLowerCase() ?? "";
    const matchesSearch =
      !search ||
      event.title.toLowerCase().includes(search) ||
      event.description.toLowerCase().includes(search);
    return matchesPriority && matchesSearch;
  });

  const createEvent = async (data: CalendarEventToForm) => {
    if (!user) return;
    await eventsService.createEvent(user.uid, data);
    await refreshEvents();
  };

  const updateEvent = async (
    id: string,
    data: Partial<CalendarEventToForm>,
  ) => {
    await eventsService.updateEvent(id, data);
    await refreshEvents();
  };

  const deleteEvent = async (id: string) => {
    await eventsService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <EventsContext.Provider
      value={{
        events,
        filteredEvents,
        loading,
        filters,
        setFilters,
        createEvent,
        updateEvent,
        deleteEvent,
        refreshEvents,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (!context) throw new Error("useEvents must be used within EventsProvider");
  return context;
}
