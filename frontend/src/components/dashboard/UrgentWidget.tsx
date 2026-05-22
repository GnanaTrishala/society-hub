import { Link as RouterLink } from "react-router-dom";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";

import PriorityChip from "../maintenance/PriorityChip";
import StatusChip from "../maintenance/StatusChip";
import type { MaintenanceRequest } from "../../types/maintenance";
import MotionSurface from "../motion/MotionSurface";
import { surfaceCardSx } from "../../lib/dashboardStyles";
import ChartEmptyState from "./ChartEmptyState";

interface UrgentWidgetProps {
  items: MaintenanceRequest[];
  totalUrgent: number;
  viewAllPath?: string;
  delay?: number;
}

export default function UrgentWidget({
  items,
  totalUrgent,
  viewAllPath = "/admin/complaints",
  delay = 0.18,
}: UrgentWidgetProps) {
  return (
    <MotionSurface delay={delay} hover={false}>
    <Paper
      elevation={0}
      sx={[
        surfaceCardSx,
        { p: 2.5, height: "100%" },
        totalUrgent > 0
          ? {
              bgcolor: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(211, 47, 47, 0.08)"
                  : "rgba(211, 47, 47, 0.04)",
              borderColor: "error.light",
            }
          : {},
      ]}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <PriorityHighIcon color="error" fontSize="small" />
          <Typography variant="subtitle1" fontWeight={700}>
            Urgent
          </Typography>
        </Box>
        {totalUrgent > 0 && (
          <Typography variant="caption" fontWeight={700} color="error.main">
            {totalUrgent} open
          </Typography>
        )}
      </Box>

      {items.length === 0 ? (
        <ChartEmptyState message="No urgent open complaints" />
      ) : (
        <Stack spacing={1.5}>
          {items.slice(0, 5).map((item) => (
            <Paper
              key={item.id}
              variant="outlined"
              sx={{
                p: 1.5,
                borderColor: "divider",
                transition: "box-shadow 0.2s",
                "&:hover": { boxShadow: 1 },
              }}
            >
              <Typography variant="subtitle2" fontWeight={600} noWrap>
                {item.title}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                {item.building_name} · {item.flat_number}
              </Typography>
              <Stack direction="row" spacing={0.75} sx={{ mt: 1 }} flexWrap="wrap" useFlexGap>
                <PriorityChip priority={item.priority} />
                <StatusChip status={item.status} />
              </Stack>
            </Paper>
          ))}
        </Stack>
      )}

      {totalUrgent > 0 && (
        <Button
          component={RouterLink}
          to={viewAllPath}
          size="small"
          fullWidth
          sx={{ mt: 2 }}
        >
          View all complaints
        </Button>
      )}
    </Paper>
    </MotionSurface>
  );
}
