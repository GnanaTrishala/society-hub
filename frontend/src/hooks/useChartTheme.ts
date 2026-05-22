import { useTheme } from "@mui/material";

export function useChartTheme() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return {
    colors: [
      "#f59e0b",
      "#3b82f6",
      "#4f46e5",
      "#10b981",
      "#ef4444",
      "#0d9488",
    ],
    gridStroke: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
    axisColor: theme.palette.text.secondary,
    tooltipBg: theme.palette.background.paper,
    tooltipBorder: theme.palette.divider,
    primary: theme.palette.primary.main,
    secondary: theme.palette.secondary.main,
  };
}
