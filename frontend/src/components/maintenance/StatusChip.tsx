import { Chip } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import { STATUS_COLORS } from "../../lib/maintenance";
import type { RequestStatus } from "../../types/maintenance";

interface StatusChipProps {
  status: RequestStatus;
}

const LABELS: Record<RequestStatus, string> = {
  pending: "Pending",
  assigned: "Assigned",
  in_progress: "In Progress",
  completed: "Completed",
  rejected: "Rejected",
};

const COLOR_MAP: Record<string, string> = {
  default: "#64748b",
  primary: "#4f46e5",
  secondary: "#0d9488",
  error: "#ef4444",
  info: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
};

export default function StatusChip({ status }: StatusChipProps) {
  const theme = useTheme();
  const colorKey = STATUS_COLORS[status];
  const hex = COLOR_MAP[colorKey] ?? theme.palette.primary.main;

  return (
    <Chip
      label={LABELS[status]}
      size="small"
      sx={{
        fontWeight: 600,
        fontSize: "0.7rem",
        height: 24,
        bgcolor: alpha(hex, 0.1),
        color: hex,
        border: `1px solid ${alpha(hex, 0.22)}`,
        "& .MuiChip-label": { px: 1.25 },
      }}
    />
  );
}
