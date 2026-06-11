"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Box, Button, Typography, CircularProgress } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useAuth } from "@/contexts/AuthContext";
import { useEvents } from "@/contexts/EventsContext";
import AppShell from "@/components/layout/AppShell";
import FilterToolbar from "@/components/events/FilterToolbar";
import CalendarView from "@/components/calendar/CalendarView";
import EventList from "@/components/events/EventList";
import EventFormDialog from "@/components/events/EventFormDialog";
import DeleteEventDialog from "@/components/events/DeleteEventDialog";
import EventDetailPopover from "@/components/events/EventDetailPopover";
import { CalendarEvent, ViewMode } from "@/types";

export default function CalendarPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { events, filteredEvents, loading, filters, setFilters } = useEvents();

  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    searchParams.get("view") === "list" ? "list" : "calendar",
  );
  const [formOpen, setFormOpen] = useState(false);
  const [editEvent, setEditEvent] = useState<CalendarEvent | null>(null);
  const [deleteEvent, setDeleteEvent] = useState<CalendarEvent | null>(null);
  const [defaultDate, setDefaultDate] = useState<Date | null>(null);
  const [popoverAnchor, setPopoverAnchor] = useState<HTMLElement | null>(null);
  const [popoverEvent, setPopoverEvent] = useState<CalendarEvent | null>(null);

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
        }}
      >
        <CircularProgress sx={{ color: "primary.main" }} />
      </Box>
    );
  }

  if (!user) return null;

  const handleSelectEvent = (event: CalendarEvent, element: HTMLElement) => {
    setPopoverEvent(event);
    setPopoverAnchor(element);
  };

  const handleSelectSlot = (date: Date) => {
    setDefaultDate(date);
    setEditEvent(null);
    setFormOpen(true);
  };

  const handleEdit = (event: CalendarEvent) => {
    setEditEvent(event);
    setFormOpen(true);
  };

  const handleDelete = (event: CalendarEvent) => {
    setDeleteEvent(event);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditEvent(null);
    setDefaultDate(null);
  };

  return (
    <AppShell>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(124, 92, 252, 0.1)",
            bgcolor: "#111827",
            minHeight: 72,
          }}
        >
          <Box>
            <Typography
              variant="h5"
              color="text.primary"
              sx={{ fontWeight: 700 }}
            >
              {viewMode === "calendar" ? "Calendar" : "My Events"}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {loading
                ? "Loading…"
                : `${events.length} event${events.length !== 1 ? "s" : ""} total`}
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => {
              setEditEvent(null);
              setDefaultDate(null);
              setFormOpen(true);
            }}
            sx={{ gap: 1 }}
          >
            New Event
          </Button>
        </Box>

        <FilterToolbar
          filters={filters}
          onFilterChange={setFilters}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          totalCount={events.length}
          filteredCount={filteredEvents.length}
        />

        {loading ? (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress sx={{ color: "primary.main" }} />
          </Box>
        ) : viewMode === "calendar" ? (
          <CalendarView
            events={filteredEvents}
            onSelectEvent={handleSelectEvent}
            onSelectSlot={handleSelectSlot}
          />
        ) : (
          <EventList
            events={filteredEvents}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </Box>

      <EventFormDialog
        open={formOpen}
        onClose={handleCloseForm}
        editEvent={editEvent}
        defaultDate={defaultDate}
      />
      <DeleteEventDialog
        event={deleteEvent}
        onClose={() => setDeleteEvent(null)}
      />
      <EventDetailPopover
        event={popoverEvent}
        anchorEl={popoverAnchor}
        onClose={() => {
          setPopoverAnchor(null);
          setPopoverEvent(null);
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </AppShell>
  );
}
