import type { ReactNode } from "react";
import { Box, Paper, Typography } from "@mui/material";

import MotionSurface from "../motion/MotionSurface";
import { cardHoverSx, surfaceCardSx } from "../../lib/dashboardStyles";

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  height?: number;
  action?: ReactNode;
  delay?: number;
}

export default function ChartCard({
  title,
  subtitle,
  children,
  height = 280,
  action,
  delay = 0,
}: ChartCardProps) {
  return (
    <MotionSurface delay={delay} hover>
      <Paper
        elevation={0}
        sx={[
          surfaceCardSx,
          cardHoverSx,
          {
            p: 2.5,
            height: "100%",
            display: "flex",
            flexDirection: "column",
          },
        ]}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: subtitle ? 0.5 : 1.5,
            gap: 1,
          }}
        >
          <Box>
            <Typography variant="subtitle1" fontWeight={700}>
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.25 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          {action}
        </Box>
        <Box sx={{ flex: 1, minHeight: height, width: "100%" }}>{children}</Box>
      </Paper>
    </MotionSurface>
  );
}
