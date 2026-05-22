import { Link as RouterLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import ApartmentIcon from "@mui/icons-material/Apartment";
import { Box, Container, Link, Paper, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";

import { defaultTransition, fadeUp } from "../lib/motion";
import { surfaceCardSx } from "../lib/dashboardStyles";

export default function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        py: 4,
        position: "relative",
        overflow: "hidden",
        bgcolor: "background.default",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "120%",
          height: "60%",
          background: (theme) =>
            `radial-gradient(ellipse 60% 50% at 50% 0%, ${alpha(theme.palette.primary.main, 0.12)}, transparent 70%)`,
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          component={motion.div}
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={defaultTransition}
          sx={{ textAlign: "center", mb: 3 }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
              background: (theme) =>
                `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              boxShadow: (theme) => `0 8px 24px ${alpha(theme.palette.primary.main, 0.35)}`,
            }}
          >
            <ApartmentIcon sx={{ color: "#fff", fontSize: 28 }} />
          </Box>
          <Typography variant="h4" fontWeight={800} gutterBottom letterSpacing="-0.03em">
            SocietyHub Lite
          </Typography>
          <Typography color="text.secondary">
            Modern society operations, simplified
          </Typography>
        </Box>

        <Paper
          component={motion.div}
          initial={{ ...fadeUp.initial, y: 20 }}
          animate={fadeUp.animate}
          transition={{ ...defaultTransition, delay: 0.08 }}
          elevation={0}
          sx={[surfaceCardSx, { p: { xs: 3, sm: 4 } }]}
        >
          <Outlet />
        </Paper>

        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2.5 }}>
          <Link component={RouterLink} to="/login" underline="hover" fontWeight={500}>
            Login
          </Link>
          {" · "}
          <Link component={RouterLink} to="/register" underline="hover" fontWeight={500}>
            Register
          </Link>
        </Typography>
      </Container>
    </Box>
  );
}
