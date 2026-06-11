"use client";

import {
  Box,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
  InputAdornment,
  Chip,
  Stack,
} from "@mui/material";
import { Search, CalendarMonth, ViewList } from "@mui/icons-material";
import { EventFilters, EventPriority, ViewMode } from "@/types";
import { priorityColors } from "@/theme";

interface FilterToolbarProps {
  filters: EventFilters;
  onFilterChange: (filters: EventFilters) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  totalCount: number;
  filteredCount: number;
}

const priorities: Array<{ value: EventPriority | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "normal", label: "Normal" },
  { value: "important", label: "Important" },
  { value: "critical", label: "Critical" },
];

export default function FilterToolbar({
  filters,
  onFilterChange,
  viewMode,
  onViewModeChange,
  totalCount,
  filteredCount,
}: FilterToolbarProps) {
  return (
    <Box
      sx={{
        px: 3,
        py: 2,
        borderBottom: "1px solid rgba(124, 92, 252, 0.1)",
        display: "flex",
        alignItems: "center",
        gap: 2,
        flexWrap: "wrap",
      }}
    >
      <TextField
        size="small"
        placeholder="Search events…"
        value={filters.search ?? ""}
        onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ fontSize: 18, color: "text.secondary" }} />
              </InputAdornment>
            ),
          },
        }}
        sx={{ width: 220 }}
      />

      <Stack direction="row" spacing={1}>
        {priorities.map((p) => {
          const isActive = (filters.priority ?? "all") === p.value;
          const colors =
            p.value !== "all" ? priorityColors[p.value as EventPriority] : null;
          return (
            <Chip
              key={p.value}
              label={p.label}
              clickable
              onClick={() =>
                onFilterChange({
                  ...filters,
                  priority: p.value as EventPriority | "all",
                })
              }
              sx={{
                bgcolor: isActive
                  ? colors
                    ? colors.bg
                    : "rgba(124,92,252,0.15)"
                  : "transparent",
                color: isActive
                  ? colors
                    ? colors.text
                    : "primary.main"
                  : "text.secondary",
                border: `1px solid ${isActive ? (colors ? colors.border : "#7C5CFC") : "rgba(124,92,252,0.15)"}`,
                borderRadius: "8px",
                fontWeight: isActive ? 600 : 400,
                fontSize: "0.75rem",
                height: 30,
                "&:hover": { opacity: 0.85 },
              }}
            />
          );
        })}
      </Stack>

      <Box sx={{ flex: 1 }} />

      {filteredCount < totalCount && (
        <Box sx={{ color: "text.secondary", fontSize: "0.8rem" }}>
          {filteredCount} of {totalCount}
        </Box>
      )}

      <ToggleButtonGroup
        value={viewMode}
        exclusive
        onChange={(_, v) => v && onViewModeChange(v)}
        size="small"
        sx={{
          "& .MuiToggleButton-root": {
            border: "1px solid rgba(124,92,252,0.2)",
            color: "text.secondary",
            px: 1.5,
            "&.Mui-selected": {
              bgcolor: "rgba(124,92,252,0.15)",
              color: "primary.main",
              borderColor: "rgba(124,92,252,0.4)",
            },
          },
        }}
      >
        <ToggleButton value="calendar">
          <CalendarMonth sx={{ fontSize: 18 }} />
        </ToggleButton>
        <ToggleButton value="list">
          <ViewList sx={{ fontSize: 18 }} />
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}
