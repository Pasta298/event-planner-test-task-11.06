import { priorityColors } from "@/theme";
import { EventPriority } from "@/types";
import { Chip } from "@mui/material";

interface PriorityChipProps {
  priority: EventPriority;
  size?: "small" | "medium";
}

const labels: Record<EventPriority, string> = {
  normal: "Normal",
  important: "Important",
  critical: "Critical",
};

export default function PriorityChip({
  priority,
  size = "small",
}: PriorityChipProps) {
  const colors = priorityColors[priority];

  return (
    <Chip
      label={labels[priority]}
      size={size}
      sx={{
        bgcolor: colors.bg,
        color: colors.text,
        border: `1px solid ${colors.border}`,
        borderRadius: "6px",
        fontWeight: 600,
        fontSize: size === "small" ? "0.7rem" : "0.8rem",
      }}
    />
  );
}
