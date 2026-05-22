import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

import type { AnnouncementPreview } from "../../types/dashboard";
import MotionSurface from "../motion/MotionSurface";
import { surfaceCardSx } from "../../lib/dashboardStyles";
import ChartEmptyState from "./ChartEmptyState";

interface AnnouncementsPanelProps {
  announcements: AnnouncementPreview[];
  delay?: number;
}

export default function AnnouncementsPanel({
  announcements,
  delay = 0.1,
}: AnnouncementsPanelProps) {
  return (
    <MotionSurface delay={delay} hover>
      <Paper elevation={0} sx={[surfaceCardSx, { p: 2.5, height: "100%" }]}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <CampaignOutlinedIcon color="primary" fontSize="small" />
          <Typography variant="subtitle1" fontWeight={700}>
            Announcements
          </Typography>
        </Box>
        {announcements.length === 0 ? (
          <ChartEmptyState message="No announcements" />
        ) : (
          <Stack spacing={1.5}>
            {announcements.map((item) => (
              <Paper
                key={item.id}
                variant="outlined"
                sx={{
                  p: 2,
                  borderColor: (theme) => alpha(theme.palette.text.primary, 0.08),
                  borderRadius: 2,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    borderColor: "primary.light",
                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
                    transform: "translateX(4px)",
                  },
                }}
              >
                <Typography variant="subtitle2" fontWeight={600}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {item.summary}
                </Typography>
                <Typography variant="caption" color="text.disabled" display="block" sx={{ mt: 1 }}>
                  {new Date(item.posted_at).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </Typography>
              </Paper>
            ))}
          </Stack>
        )}
      </Paper>
    </MotionSurface>
  );
}
