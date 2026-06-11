export type EventPriority = "normal" | "important" | "critical";

export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  priority: EventPriority;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarEventToForm {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  priority: EventPriority;
}

export interface EventFilters {
  priority?: EventPriority | "all";
  search?: string;
}

export type ViewMode = "calendar" | "list";
