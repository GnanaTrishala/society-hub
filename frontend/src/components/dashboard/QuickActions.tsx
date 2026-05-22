import type { ReactNode } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Paper, Typography } from "@mui/material";

import MotionSurface from "../motion/MotionSurface";
import { surfaceCardSx } from "../../lib/dashboardStyles";

export interface QuickAction {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  to?: string;
  variant?: "contained" | "outlined";
}

interface QuickActionsProps {
  title?: string;
  actions: QuickAction[];
  delay?: number;
}

export default function QuickActions({
  title = "Quick actions",
  actions,
  delay = 0.05,
}: QuickActionsProps) {
  return (
    <MotionSurface delay={delay} hover={false}>
      <Paper elevation={0} sx={[surfaceCardSx, { p: 2.5, height: "100%" }]}>
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          {title}
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {actions.map((action) =>
            action.to ? (
              <Button
                key={action.label}
                component={RouterLink}
                to={action.to}
                variant={action.variant ?? "outlined"}
                startIcon={action.icon}
                fullWidth
                sx={{ justifyContent: "flex-start", py: 1.35, borderRadius: 2 }}
              >
                {action.label}
              </Button>
            ) : (
              <Button
                key={action.label}
                variant={action.variant ?? "outlined"}
                startIcon={action.icon}
                fullWidth
                sx={{ justifyContent: "flex-start", py: 1.35, borderRadius: 2 }}
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            ),
          )}
        </Box>
      </Paper>
    </MotionSurface>
  );
}
