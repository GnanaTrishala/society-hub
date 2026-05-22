import { Chip } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import { PRIORITIES } from "../../lib/maintenance";
import type { Priority } from "../../types/maintenance";

interface PriorityChipProps {
  priority: Priority;
}

const PRIORITY_HEX: Record<Priority, string> = {
  low: "#64748b",
  medium: "#3b82f6",
  high: "#f59e0b",
  urgent: "#ef4444",
};

export default function PriorityChip({ priority }: PriorityChipProps) {
  const theme = useTheme();
  const label = PRIORITIES.find((p) => p.value === priority)?.label ?? priority;
  const hex = PRIORITY_HEX[priority] ?? theme.palette.primary.main;

  return (
    <Chip
      label={label}
      size="small"
      sx={{
        fontWeight: 600,
        fontSize: "0.7rem",
        height: 24,
        bgcolor: alpha(hex, 0.1),
        color: hex,
        border: `1px solid ${alpha(hex, 0.2)}`,
      }}
    />
  );
}
