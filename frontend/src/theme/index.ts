import { createTheme, alpha } from "@mui/material/styles";

const primary = "#4f46e5";
const primaryDark = "#4338ca";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: primary,
      light: "#818cf8",
      dark: primaryDark,
    },
    secondary: {
      main: "#0d9488",
      light: "#2dd4bf",
      dark: "#0f766e",
    },
    text: {
      primary: "#0f172a",
      secondary: "#64748b",
    },
    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },
    divider: "rgba(15, 23, 42, 0.08)",
    success: { main: "#10b981" },
    warning: { main: "#f59e0b" },
    error: { main: "#ef4444" },
    info: { main: "#3b82f6" },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h4: { fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.2 },
    h5: { fontWeight: 700, letterSpacing: "-0.02em" },
    h6: { fontWeight: 600, letterSpacing: "-0.01em" },
    subtitle1: { fontWeight: 600, letterSpacing: "-0.01em" },
    body2: { lineHeight: 1.65 },
    overline: { fontWeight: 600, letterSpacing: "0.06em" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 10,
          boxShadow: "none",
          transition: "all 0.2s ease",
          "&:hover": {
            boxShadow: "0 4px 14px rgba(79, 70, 229, 0.25)",
          },
        },
        contained: {
          background: `linear-gradient(135deg, ${primary} 0%, ${primaryDark} 100%)`,
          "&:hover": {
            background: `linear-gradient(135deg, ${primaryDark} 0%, #3730a3 100%)`,
          },
        },
        outlined: {
          borderColor: alpha("#0f172a", 0.12),
          "&:hover": {
            borderColor: alpha(primary, 0.4),
            bgcolor: alpha(primary, 0.04),
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
        },
        sizeSmall: {
          height: 26,
          fontSize: "0.75rem",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: "background-color 0.15s ease",
          "&:last-child td": { borderBottom: 0 },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          margin: "2px 10px",
          transition: "all 0.2s ease",
          "&.Mui-selected": {
            backgroundColor: alpha(primary, 0.1),
            color: primary,
            "& .MuiListItemIcon-root": {
              color: primary,
            },
            "&:hover": {
              backgroundColor: alpha(primary, 0.14),
            },
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});
