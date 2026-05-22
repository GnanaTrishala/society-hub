import { motion } from "framer-motion";
import { Box, Paper, Typography } from "@mui/material";

import MotionSurface from "../motion/MotionSurface";
import { defaultTransition } from "../../lib/motion";
import { surfaceCardSx } from "../../lib/dashboardStyles";

interface CompletionSummaryProps {
  completed: number;
  total: number;
  label?: string;
  delay?: number;
}

export default function CompletionSummary({
  completed,
  total,
  label = "Resolution rate",
  delay = 0.12,
}: CompletionSummaryProps) {
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <MotionSurface delay={delay} hover>
      <Paper
        elevation={0}
        sx={[
          surfaceCardSx,
          {
            p: 2.5,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          },
        ]}
      >
        <Typography variant="overline" color="text.secondary">
          {label}
        </Typography>
        <Typography
          variant="h3"
          fontWeight={800}
          color="success.main"
          sx={{ my: 1, letterSpacing: "-0.03em" }}
        >
          {rate}%
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {completed} of {total} requests resolved
        </Typography>
        <Box
          sx={{
            mt: 2,
            height: 8,
            borderRadius: 4,
            bgcolor: "action.hover",
            overflow: "hidden",
          }}
        >
          <Box
            component={motion.div}
            initial={{ width: 0 }}
            animate={{ width: `${rate}%` }}
            transition={{ ...defaultTransition, duration: 0.8, delay: delay + 0.2 }}
            sx={{
              height: "100%",
              borderRadius: 4,
              background: (theme) =>
                `linear-gradient(90deg, ${theme.palette.success.light}, ${theme.palette.success.main})`,
            }}
          />
        </Box>
      </Paper>
    </MotionSurface>
  );
}
