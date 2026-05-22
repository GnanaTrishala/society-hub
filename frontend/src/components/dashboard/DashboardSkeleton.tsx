import { motion } from "framer-motion";
import { Box, Grid, Paper, Skeleton } from "@mui/material";

import { surfaceCardSx } from "../../lib/dashboardStyles";

interface DashboardSkeletonProps {
  stats?: number;
  charts?: number;
  table?: boolean;
}

function PulseSkeleton({ height, width = "100%" }: { height: number; width?: number | string }) {
  return (
    <Skeleton
      variant="rounded"
      height={height}
      width={width}
      animation="wave"
      sx={{ bgcolor: "action.hover", borderRadius: 2 }}
    />
  );
}

export default function DashboardSkeleton({
  stats = 4,
  charts = 0,
  table = false,
}: DashboardSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <PulseSkeleton height={120} />
      <Grid container spacing={2.5} sx={{ mt: 0, mb: 3 }}>
        {Array.from({ length: stats }).map((_, i) => (
          <Grid item xs={12} sm={6} md={4} lg={stats > 4 ? 2.4 : 4} key={i}>
            <Paper sx={[surfaceCardSx, { p: 2.5 }]}>
              <PulseSkeleton height={16} width="55%" />
              <PulseSkeleton height={44} width="40%" />
            </Paper>
          </Grid>
        ))}
      </Grid>
      {charts > 0 && (
        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          {Array.from({ length: charts }).map((_, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Paper sx={[surfaceCardSx, { p: 2.5 }]}>
                <PulseSkeleton height={24} width="45%" />
                <PulseSkeleton height={260} />
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
      {table && (
        <Paper sx={[surfaceCardSx, { p: 2.5 }]}>
          <PulseSkeleton height={28} width="30%" />
          <Box sx={{ mt: 2 }}>
            <PulseSkeleton height={200} />
          </Box>
        </Paper>
      )}
    </motion.div>
  );
}
