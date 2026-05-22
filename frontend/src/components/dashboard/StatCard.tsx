import type { ReactNode } from "react";
import { Box, Paper, Typography } from "@mui/material";

import { cardHoverSx, statIconBoxSx, surfaceCardSx } from "../../lib/dashboardStyles";

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon?: ReactNode;
  color?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  color = "primary.main",
}: StatCardProps) {
  return (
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
          gap: 1.5,
        },
      ]}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <Typography variant="overline" color="text.secondary">
          {title}
        </Typography>
        {icon && <Box sx={statIconBoxSx(color)}>{icon}</Box>}
      </Box>
      <Typography
        variant="h4"
        fontWeight={800}
        sx={{ color, lineHeight: 1.1, letterSpacing: "-0.03em" }}
      >
        {value}
      </Typography>
      {subtitle && (
        <Typography variant="caption" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Paper>
  );
}
