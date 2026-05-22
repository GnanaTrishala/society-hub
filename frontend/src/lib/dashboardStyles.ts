import { alpha } from "@mui/material/styles";

/** Premium card surface — Framer / Linear inspired */
export const surfaceCardSx = {
  border: 1,
  borderColor: (theme: { palette: { text: { primary: string } } }) =>
    alpha(theme.palette.text.primary, 0.08),
  borderRadius: 3,
  bgcolor: "background.paper",
  boxShadow: (theme: { palette: { mode: string } }) =>
    theme.palette.mode === "dark"
      ? "0 1px 0 rgba(255,255,255,0.05) inset"
      : "0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 24px rgba(15, 23, 42, 0.04)",
};

export const cardHoverSx = {
  transition: "box-shadow 0.25s ease, border-color 0.25s ease",
};

export const dashboardPageSx = {
  maxWidth: 1440,
  mx: "auto",
  width: "100%",
};

export const mainCanvasSx = {
  position: "relative",
  minHeight: "100%",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "100%",
    maxWidth: 900,
    height: 320,
    background: (theme: { palette: { primary: { main: string } } }) =>
      `radial-gradient(ellipse 70% 60% at 50% -10%, ${alpha(theme.palette.primary.main, 0.09)}, transparent 70%)`,
    pointerEvents: "none",
    zIndex: 0,
  },
  "& > *": {
    position: "relative",
    zIndex: 1,
  },
};

export const headerGradientSx = {
  background: (theme: {
    palette: { primary: { main: string }; secondary: { main: string }; background: { paper: string } };
  }) =>
    `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.06)} 0%, ${theme.palette.background.paper} 50%, ${alpha(theme.palette.secondary.main, 0.04)} 100%)`,
  border: 1,
  borderColor: (theme: { palette: { text: { primary: string } } }) =>
    alpha(theme.palette.text.primary, 0.08),
  boxShadow: "0 4px 24px rgba(15, 23, 42, 0.04)",
};

export const statIconBoxSx = (color: string) => (theme: any) => {
  const resolvedColor =
    color.split(".").reduce((acc, part) => acc?.[part], theme.palette as any) || color;

  return {
    width: 44,
    height: 44,
    borderRadius: 2.5,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `linear-gradient(135deg, ${alpha(resolvedColor, 0.12)} 0%, ${alpha(resolvedColor, 0.04)} 100%)`,
    color: resolvedColor,
    flexShrink: 0,
    border: `1px solid ${alpha(resolvedColor, 0.12)}`,
  };
};

export const sectionSpacing = 3;
