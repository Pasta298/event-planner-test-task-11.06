"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { DeleteOutlined } from "@mui/icons-material";
import { CalendarEvent } from "@/types";
import { useEvents } from "@/contexts/EventsContext";

interface DeleteEventDialogProps {
  event: CalendarEvent | null;
  onClose: () => void;
}

export default function DeleteEventDialog({
  event,
  onClose,
}: DeleteEventDialogProps) {
  const { deleteEvent } = useEvents();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!event) return;
    setLoading(true);
    try {
      await deleteEvent(event.id);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={!!event} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle
        sx={{ display: "flex", alignItems: "center", gap: 1.5, pb: 1 }}
      >
        <DeleteOutlined sx={{ color: "error.main" }} />
        <Typography sx={{ fontWeight: 700 }}>Delete Event</Typography>
      </DialogTitle>
      <DialogContent>
        <Typography color="text.secondary">
          Are you sure you want to permanently delete{" "}
          <strong style={{ color: "#F0F2FF" }}>{event?.title}</strong>? This
          action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{ borderColor: "rgba(124,92,252,0.3)", color: "text.secondary" }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          disabled={loading}
          sx={{ bgcolor: "error.main", "&:hover": { bgcolor: "#D32F2F" } }}
        >
          {loading ? "Deleting…" : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
