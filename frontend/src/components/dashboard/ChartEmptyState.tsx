import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import { Box, Typography } from "@mui/material";

interface ChartEmptyStateProps {
  message?: string;
}

export default function ChartEmptyState({
  message = "No data available yet",
}: ChartEmptyStateProps) {
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "text.secondary",
        gap: 1,
      }}
    >
      <BarChartOutlinedIcon sx={{ fontSize: 40, opacity: 0.35 }} />
      <Typography variant="body2">{message}</Typography>
    </Box>
  );
}
