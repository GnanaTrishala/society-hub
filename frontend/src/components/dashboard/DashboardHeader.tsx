import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Box, Paper, Typography } from "@mui/material";

import { defaultTransition, fadeUp } from "../../lib/motion";
import { headerGradientSx, surfaceCardSx } from "../../lib/dashboardStyles";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  actions?: ReactNode;
  gradient?: boolean;
}

export default function DashboardHeader({
  title,
  subtitle,
  badge,
  actions,
  gradient = false,
}: DashboardHeaderProps) {
  return (
    <Box
      component={motion.div}
      initial={fadeUp.initial}
      animate={fadeUp.animate}
      transition={{ ...defaultTransition, duration: 0.4 }}
    >
    <Paper
      elevation={0}
      sx={[
        surfaceCardSx,
        gradient ? headerGradientSx : {},
        { p: { xs: 2.5, sm: 3 }, mb: 3, borderRadius: 3 },
      ]}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom={Boolean(subtitle || badge)}
            sx={{ letterSpacing: "-0.03em" }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, lineHeight: 1.6 }}>
              {subtitle}
            </Typography>
          )}
          {badge && <Box sx={{ mt: 1.5 }}>{badge}</Box>}
        </Box>
        {actions && (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, flexShrink: 0 }}>
            {actions}
          </Box>
        )}
      </Box>
    </Paper>
    </Box>
  );
}
