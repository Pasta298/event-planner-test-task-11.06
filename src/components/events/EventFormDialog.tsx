"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { Close } from "@mui/icons-material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import dayjs, { Dayjs } from "dayjs";
import { CalendarEvent, CalendarEventToForm, EventPriority } from "@/types";
import { useEvents } from "@/contexts/EventsContext";

interface EventFormDialogProps {
  open: boolean;
  onClose: () => void;
  editEvent?: CalendarEvent | null;
  defaultDate?: Date | null;
}

const defaultForm = (): CalendarEventToForm => ({
  title: "",
  description: "",
  startDate: new Date().toISOString(),
  endDate: new Date(Date.now() + 3600000).toISOString(),
  priority: "normal",
});

export default function EventFormDialog({
  open,
  onClose,
  editEvent,
  defaultDate,
}: EventFormDialogProps) {
  const { createEvent, updateEvent } = useEvents();
  const [form, setForm] = useState<CalendarEventToForm>(defaultForm());
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof CalendarEventToForm, string>>
  >({});

  useEffect(() => {
    if (editEvent) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        title: editEvent.title,
        description: editEvent.description,
        startDate: editEvent.startDate,
        endDate: editEvent.endDate,
        priority: editEvent.priority,
      });
    } else if (defaultDate) {
      const start = new Date(defaultDate);
      const end = new Date(defaultDate.getTime() + 3600000);
      setForm({
        ...defaultForm(),
        startDate: start.toISOString(),
        endDate: end.toISOString(),
      });
    } else {
      setForm(defaultForm());
    }
    setErrors({});
  }, [editEvent, defaultDate, open]);

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (new Date(form.endDate) <= new Date(form.startDate))
      newErrors.endDate = "End must be after start";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      if (editEvent) {
        await updateEvent(editEvent.id, form);
      } else {
        await createEvent(form);
      }
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
        }}
      >
        <Typography sx={{ fontWeight: 700 }}>
          {editEvent ? "Edit Event" : "New Event"}
        </Typography>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{ color: "text.secondary" }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          <TextField
            label="Event Name"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            error={!!errors.title}
            helperText={errors.title}
            fullWidth
            autoFocus
            placeholder="e.g. Team standup, Doctor appointment…"
            sx={{ mt: 1 }}
          />

          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            fullWidth
            multiline
            rows={3}
            placeholder="Add more details (optional)"
          />

          <DateTimePicker
            label="Start Date & Time"
            value={dayjs(form.startDate)}
            onChange={(val: Dayjs | null) =>
              val && setForm({ ...form, startDate: val.toISOString() })
            }
            slotProps={{ textField: { fullWidth: true } }}
          />

          <DateTimePicker
            label="End Date & Time"
            value={dayjs(form.endDate)}
            onChange={(val: Dayjs | null) =>
              val && setForm({ ...form, endDate: val.toISOString() })
            }
            minDateTime={dayjs(form.startDate)}
            slotProps={{
              textField: {
                fullWidth: true,
                error: !!errors.endDate,
                helperText: errors.endDate,
              },
            }}
          />

          <FormControl fullWidth>
            <InputLabel>Priority</InputLabel>
            <Select
              value={form.priority}
              label="Priority"
              onChange={(e) =>
                setForm({ ...form, priority: e.target.value as EventPriority })
              }
            >
              <MenuItem value="normal">🔵 Normal</MenuItem>
              <MenuItem value="important">🟡 Important</MenuItem>
              <MenuItem value="critical">🔴 Critical</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, pt: 1, gap: 1 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{ borderColor: "rgba(124,92,252,0.3)", color: "text.secondary" }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading}
          sx={{ px: 3 }}
        >
          {loading ? "Saving…" : editEvent ? "Save Changes" : "Create Event"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
