import { Box, Paper, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

import MotionSurface from "../motion/MotionSurface";
import PriorityChip from "../maintenance/PriorityChip";
import StatusChip from "../maintenance/StatusChip";
import type { MaintenanceRequest } from "../../types/maintenance";
import { surfaceCardSx } from "../../lib/dashboardStyles";
import ChartEmptyState from "./ChartEmptyState";

interface ActivityFeedProps {
  title?: string;
  items: MaintenanceRequest[];
  emptyMessage?: string;
  delay?: number;
}

function formatRelativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function ActivityFeed({
  title = "Recent activity",
  items,
  emptyMessage = "No recent activity",
  delay = 0.15,
}: ActivityFeedProps) {
  return (
    <MotionSurface delay={delay} hover={false}>
    <Paper elevation={0} sx={[surfaceCardSx, { overflow: "hidden" }]}>
      <Typography variant="subtitle1" fontWeight={700} sx={{ px: 2.5, pt: 2.5, pb: 1 }}>
        {title}
      </Typography>

      {items.length === 0 ? (
        <Box sx={{ px: 2.5, pb: 2.5 }}>
          <ChartEmptyState message={emptyMessage} />
        </Box>
      ) : (
        <Stack divider={<Box sx={{ borderBottom: 1, borderColor: "divider" }} />}>
          {items.map((item) => (
            <Box
              key={item.id}
              sx={{
                px: 2.5,
                py: 2,
                transition: "background-color 0.2s ease",
                "&:hover": { bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04) },
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1, mb: 0.5 }}>
                <Typography variant="subtitle2" fontWeight={600} noWrap sx={{ flex: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="caption" color="text.disabled" flexShrink={0}>
                  {formatRelativeTime(item.updated_at)}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" display="block">
                {item.building_name} · {item.flat_number}
                {item.resident ? ` · ${item.resident.full_name}` : ""}
              </Typography>
              <Stack direction="row" spacing={0.75} sx={{ mt: 1 }} flexWrap="wrap" useFlexGap>
                <StatusChip status={item.status} />
                <PriorityChip priority={item.priority} />
              </Stack>
            </Box>
          ))}
        </Stack>
      )}
    </Paper>
    </MotionSurface>
  );
}
