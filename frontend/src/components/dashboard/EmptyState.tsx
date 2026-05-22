import type { ReactNode } from "react";
import { motion } from "framer-motion";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

import { defaultTransition, fadeUp } from "../../lib/motion";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Box
      component={motion.div}
      initial={fadeUp.initial}
      animate={fadeUp.animate}
      transition={defaultTransition}
      sx={{
        py: 5,
        px: 3,
        textAlign: "center",
        border: 1,
        borderColor: (theme) => alpha(theme.palette.text.primary, 0.08),
        borderRadius: 3,
        bgcolor: (theme) => alpha(theme.palette.background.default, 0.6),
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mx: "auto",
          mb: 2,
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
        }}
      >
        <InboxOutlinedIcon sx={{ fontSize: 28, color: "text.disabled" }} />
      </Box>
      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
        {title}
      </Typography>
      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: action ? 2 : 0, maxWidth: 360, mx: "auto" }}
        >
          {description}
        </Typography>
      )}
      {action}
    </Box>
  );
}
