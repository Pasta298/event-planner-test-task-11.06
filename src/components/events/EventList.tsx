"use client";

import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  Stack,
  Divider,
} from "@mui/material";
import {
  EditOutlined,
  DeleteOutlined,
  AccessTime,
  CalendarToday,
} from "@mui/icons-material";
import { format, isToday, isTomorrow, isPast, parse } from "date-fns";
import { CalendarEvent } from "@/types";
import PriorityChip from "../ui/PriorityChip";
import { priorityColors } from "@/theme";

interface EventListProps {
  events: CalendarEvent[];
  onEdit: (event: CalendarEvent) => void;
  onDelete: (event: CalendarEvent) => void;
}

function groupEventsByDate(events: CalendarEvent[]) {
  const groups: Record<string, CalendarEvent[]> = {};
  events.forEach((event) => {
    const key = format(new Date(event.startDate), "yyyy-MM-dd");
    if (!groups[key]) groups[key] = [];
    groups[key].push(event);
  });
  return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
}

function getDateLabel(dateStr: string): string {
  const date = parse(dateStr, "yyyy-MM-dd", new Date());
  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";
  return format(date, "EEEE, MMMM d, yyyy");
}

export default function EventList({
  events,
  onEdit,
  onDelete,
}: EventListProps) {
  if (events.length === 0) {
    return (
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          opacity: 0.6,
        }}
      >
        <CalendarToday
          sx={{ fontSize: 48, color: "primary.main", opacity: 0.4 }}
        />
        <Typography color="text.secondary">No events found</Typography>
      </Box>
    );
  }

  const groups = groupEventsByDate(events);

  return (
    <Box sx={{ flex: 1, overflow: "auto", px: 3, py: 2.5 }}>
      <Stack spacing={3}>
        {groups.map(([dateKey, dayEvents]) => {
          const date = parse(dateKey, "yyyy-MM-dd", new Date());
          const isPastDate = isPast(
            new Date(
              date.getFullYear(),
              date.getMonth(),
              date.getDate(),
              23,
              59,
              59,
            ),
          );
          return (
            <Box key={dateKey}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  mb: 1.5,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: isToday(new Date(dateKey))
                      ? "primary.main"
                      : isPastDate
                        ? "text.secondary"
                        : "text.primary",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                  }}
                >
                  {getDateLabel(dateKey)}
                </Typography>
                <Divider
                  sx={{ flex: 1, borderColor: "rgba(124,92,252,0.1)" }}
                />
              </Box>

              <Stack spacing={1}>
                {dayEvents.map((event) => {
                  const colors = priorityColors[event.priority];
                  const past = isPast(new Date(event.endDate));
                  return (
                    <Card
                      key={event.id}
                      sx={{
                        borderLeft: `3px solid ${colors.border}`,
                        opacity: past ? 0.6 : 1,
                        transition: "all 0.15s ease",
                        "&:hover": {
                          transform: "translateX(2px)",
                          boxShadow: `0 4px 20px rgba(0,0,0,0.3), -2px 0 0 ${colors.border}`,
                        },
                      }}
                    >
                      <CardContent
                        sx={{ py: 1.5, px: 2, "&:last-child": { pb: 1.5 } }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1,
                          }}
                        >
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                mb: 0.5,
                              }}
                            >
                              <Typography
                                variant="body1"
                                color="text.primary"
                                noWrap
                                sx={{ fontWeight: 600 }}
                              >
                                {event.title}
                              </Typography>
                              <PriorityChip priority={event.priority} />
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.5,
                              }}
                            >
                              <AccessTime
                                sx={{ fontSize: 13, color: "text.secondary" }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {format(new Date(event.startDate), "h:mm a")} —{" "}
                                {format(new Date(event.endDate), "h:mm a")}
                              </Typography>
                            </Box>
                            {event.description && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "block",
                                  mt: 0.5,
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {event.description}
                              </Typography>
                            )}
                          </Box>
                          <Box
                            sx={{ display: "flex", gap: 0.5, flexShrink: 0 }}
                          >
                            <Tooltip title="Edit">
                              <IconButton
                                size="small"
                                onClick={() => onEdit(event)}
                                sx={{
                                  color: "text.secondary",
                                  "&:hover": { color: "primary.main" },
                                }}
                              >
                                <EditOutlined sx={{ fontSize: 16 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton
                                size="small"
                                onClick={() => onDelete(event)}
                                sx={{
                                  color: "text.secondary",
                                  "&:hover": { color: "error.main" },
                                }}
                              >
                                <DeleteOutlined sx={{ fontSize: 16 }} />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  );
                })}
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
}
