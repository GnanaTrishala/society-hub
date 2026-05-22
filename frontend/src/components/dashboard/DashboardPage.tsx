import type { ReactNode } from "react";
import { Box } from "@mui/material";

import { dashboardPageSx, mainCanvasSx } from "../../lib/dashboardStyles";

interface DashboardPageProps {
  children: ReactNode;
}

export default function DashboardPage({ children }: DashboardPageProps) {
  return (
    <Box sx={[dashboardPageSx, mainCanvasSx]}>
      {children}
    </Box>
  );
}
