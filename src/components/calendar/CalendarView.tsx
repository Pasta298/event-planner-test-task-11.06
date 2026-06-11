"use client";

import { useState, useCallback, useMemo } from "react";
import {
  Calendar,
  dateFnsLocalizer,
  Event as RBCEvent,
  Views,
  View,
} from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import { Box } from "@mui/material";
import { CalendarEvent } from "@/types";
import { priorityColors } from "@/theme";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales: { "en-US": enUS },
});

interface CalendarViewProps {
  events: CalendarEvent[];
  onSelectEvent: (event: CalendarEvent, element: HTMLElement) => void;
  onSelectSlot: (date: Date) => void;
}

interface RBCCalendarEvent extends RBCEvent {
  resource: CalendarEvent;
}

export default function CalendarView({
  events,
  onSelectEvent,
  onSelectSlot,
}: CalendarViewProps) {
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState<View>(Views.MONTH);

  const rbcEvents: RBCCalendarEvent[] = useMemo(
    () =>
      events.map((e) => ({
        title: e.title,
        start: new Date(e.startDate),
        end: new Date(e.endDate),
        resource: e,
      })),
    [events],
  );

  const eventStyleGetter = useCallback((event: RBCCalendarEvent) => {
    const colors = priorityColors[event.resource.priority];
    return {
      style: {
        backgroundColor: colors.bg,
        border: `1px solid ${colors.border}`,
        borderLeft: `3px solid ${colors.border}`,
        color: colors.text,
        borderRadius: "6px",
        fontSize: "0.75rem",
        fontWeight: 600,
        padding: "2px 6px",
        cursor: "pointer",
      },
    };
  }, []);

  const handleSelectEvent = useCallback(
    (event: RBCCalendarEvent, e: React.SyntheticEvent) => {
      onSelectEvent(event.resource, e.currentTarget as HTMLElement);
    },
    [onSelectEvent],
  );

  const handleSelectSlot = useCallback(
    ({ start }: { start: Date }) => {
      onSelectSlot(start);
    },
    [onSelectSlot],
  );

  return (
    <Box
      sx={{
        flex: 1,
        overflow: "hidden",
        px: 3,
        py: 2,
        "& .rbc-calendar": { height: "100%", fontFamily: "Inter, sans-serif" },
        "& .rbc-toolbar": {
          mb: 2,
          "& .rbc-toolbar-label": {
            color: "#F0F2FF",
            fontWeight: 700,
            fontSize: "1rem",
          },
          "& button": {
            color: "#8B9CC8",
            border: "1px solid rgba(124,92,252,0.2)",
            borderRadius: "8px",
            bgcolor: "transparent",
            cursor: "pointer",
            px: 1.5,
            py: 0.5,
            fontSize: "0.8rem",
            fontFamily: "Inter, sans-serif",
            "&:hover": { bgcolor: "rgba(124,92,252,0.1)", color: "#F0F2FF" },
            "&.rbc-active": {
              bgcolor: "rgba(124,92,252,0.2)",
              color: "#7C5CFC",
              borderColor: "#7C5CFC",
            },
          },
        },
        "& .rbc-month-view, & .rbc-time-view, & .rbc-agenda-view": {
          border: "1px solid rgba(124,92,252,0.1)",
          borderRadius: "12px",
          overflow: "hidden",
          bgcolor: "#1A2540",
        },
        "& .rbc-header": {
          color: "#8B9CC8",
          borderBottom: "1px solid rgba(124,92,252,0.1)",
          py: 1,
          fontSize: "0.75rem",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          bgcolor: "#111827",
        },
        "& .rbc-month-row": { borderTop: "1px solid rgba(124,92,252,0.08)" },
        "& .rbc-day-bg": { bgcolor: "transparent" },
        "& .rbc-day-bg + .rbc-day-bg": {
          borderLeft: "1px solid rgba(124,92,252,0.08)",
        },
        "& .rbc-off-range-bg": { bgcolor: "rgba(0,0,0,0.2)" },
        "& .rbc-today": { bgcolor: "rgba(124,92,252,0.05) !important" },
        "& .rbc-date-cell": {
          color: "#8B9CC8",
          fontSize: "0.8rem",
          py: 0.5,
          px: 1,
          textAlign: "right",
          "&.rbc-now": { "& a": { color: "#7C5CFC", fontWeight: 700 } },
        },
        "& .rbc-show-more": {
          color: "#7C5CFC",
          fontSize: "0.7rem",
          fontWeight: 600,
        },
        "& .rbc-time-slot": { borderTop: "1px solid rgba(124,92,252,0.05)" },
        "& .rbc-timeslot-group": {
          borderBottom: "1px solid rgba(124,92,252,0.08)",
        },
        "& .rbc-time-gutter .rbc-timeslot-group": {
          borderRight: "1px solid rgba(124,92,252,0.1)",
        },
        "& .rbc-time-header-content": {
          borderLeft: "1px solid rgba(124,92,252,0.1)",
        },
        "& .rbc-label": { color: "#8B9CC8", fontSize: "0.7rem" },
        "& .rbc-current-time-indicator": { bgcolor: "#7C5CFC" },
        "& .rbc-agenda-table": {
          "& th": {
            color: "#8B9CC8",
            borderBottom: "1px solid rgba(124,92,252,0.1)",
          },
          "& td": {
            color: "#F0F2FF",
            borderBottom: "1px solid rgba(124,92,252,0.08)",
          },
        },
      }}
    >
      <Calendar<RBCCalendarEvent>
        localizer={localizer}
        events={rbcEvents}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "100%" }}
        views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
        view={view}
        onView={setView}
        date={date}
        onNavigate={setDate}
        eventPropGetter={eventStyleGetter}
        onSelectEvent={handleSelectEvent}
        onSelectSlot={handleSelectSlot}
        selectable
        popup
      />
    </Box>
  );
}
