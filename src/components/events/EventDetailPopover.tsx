"use client";

import {
  Popover,
  Box,
  Typography,
  IconButton,
  Divider,
  Stack,
} from "@mui/material";
import {
  EditOutlined,
  DeleteOutlined,
  Close,
  AccessTime,
  Notes,
} from "@mui/icons-material";
import { format } from "date-fns";
import { CalendarEvent } from "@/types";
import PriorityChip from "../ui/PriorityChip";

interface EventDetailPopoverProps {
  event: CalendarEvent | null;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (event: CalendarEvent) => void;
}

export default function EventDetailPopover({
  event,
  anchorEl,
  onClose,
  onEdit,
  onDelete,
}: EventDetailPopoverProps) {
  if (!event) return null;

  const start = new Date(event.startDate);
  const end = new Date(event.endDate);

  return (
    <Popover
      open={!!anchorEl}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      transformOrigin={{ vertical: "top", horizontal: "left" }}
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#1E2B4A",
            border: "1px solid rgba(124, 92, 252, 0.2)",
            borderRadius: 3,
            boxShadow: "0 16px 48px rgba(0,0,0,0.4)",
            minWidth: 300,
            maxWidth: 380,
          },
        },
      }}
    >
      <Box sx={{ p: 2.5 }}>
        <Box
          sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 1.5 }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="subtitle1"
              color="text.primary"
              sx={{ lineHeight: 1.3, fontWeightL: 700 }}
            >
              {event.title}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 0.5, flexShrink: 0 }}>
            <IconButton
              size="small"
              onClick={() => {
                onEdit(event);
                onClose();
              }}
              sx={{
                color: "text.secondary",
                "&:hover": { color: "primary.main" },
              }}
            >
              <EditOutlined fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => {
                onDelete(event);
                onClose();
              }}
              sx={{
                color: "text.secondary",
                "&:hover": { color: "error.main" },
              }}
            >
              <DeleteOutlined fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={onClose}
              sx={{ color: "text.secondary" }}
            >
              <Close fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        <PriorityChip priority={event.priority} />

        <Divider sx={{ my: 1.5, borderColor: "rgba(124,92,252,0.1)" }} />

        <Stack spacing={1.5}>
          <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
            <AccessTime
              sx={{ fontSize: 16, color: "text.secondary", mt: 0.2 }}
            />
            <Box>
              <Typography variant="body2" color="text.primary">
                {format(start, "EEE, MMM d, yyyy")}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {format(start, "h:mm a")} — {format(end, "h:mm a")}
              </Typography>
            </Box>
          </Box>

          {event.description && (
            <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
              <Notes sx={{ fontSize: 16, color: "text.secondary", mt: 0.2 }} />
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ lineHeight: 1.5 }}
              >
                {event.description}
              </Typography>
            </Box>
          )}
        </Stack>
      </Box>
    </Popover>
  );
}
