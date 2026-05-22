import type { ReactNode } from "react";
import { Box } from "@mui/material";

import StaggerChildren from "../motion/StaggerChildren";

interface StatGridProps {
  children: ReactNode;
  columns?: 3 | 4 | 5;
}

const columnTemplate: Record<number, object> = {
  3: { xs: "1fr", sm: "repeat(3, 1fr)" },
  4: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
  5: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(5, 1fr)" },
};

export default function StatGrid({ children, columns = 3 }: StatGridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: columnTemplate[columns],
        gap: 2.5,
        mb: 3,
      }}
    >
      <StaggerChildren stagger={0.06}>{children}</StaggerChildren>
    </Box>
  );
}
