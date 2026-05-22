import { Box, LinearProgress, Paper, Stack, Typography } from "@mui/material";

import type { StaffPerformance } from "../../types/dashboard";
import MotionSurface from "../motion/MotionSurface";
import { surfaceCardSx } from "../../lib/dashboardStyles";
import ChartEmptyState from "./ChartEmptyState";

interface MaintenancePerformanceWidgetProps {
  staff: StaffPerformance[];
  delay?: number;
}

export default function MaintenancePerformanceWidget({
  staff,
  delay = 0.14,
}: MaintenancePerformanceWidgetProps) {
  return (
    <MotionSurface delay={delay} hover>
    <Paper elevation={0} sx={[surfaceCardSx, { p: 2.5, height: "100%" }]}>
      <Typography variant="subtitle1" fontWeight={700} gutterBottom>
        Maintenance performance
      </Typography>
      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
        Completed vs assigned tasks by staff
      </Typography>

      {staff.length === 0 ? (
        <ChartEmptyState message="No staff assignments yet" />
      ) : (
        <Stack spacing={2.5}>
          {staff.map((member) => {
            const rate =
              member.assigned > 0
                ? Math.round((member.completed / member.assigned) * 100)
                : 0;
            return (
              <Box key={member.staff_id}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}>
                  <Typography variant="body2" fontWeight={600} noWrap>
                    {member.staff_name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {member.completed}/{member.assigned} · {rate}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={rate}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: "action.hover",
                    "& .MuiLinearProgress-bar": { borderRadius: 4 },
                  }}
                />
              </Box>
            );
          })}
        </Stack>
      )}
    </Paper>
    </MotionSurface>
  );
}
