import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import ApartmentIcon from "@mui/icons-material/Apartment";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";

import PageTransition from "../components/motion/PageTransition";
import { useAuth } from "../context/AuthContext";
import { defaultTransition, slideInLeft } from "../lib/motion";
import { getNavItems } from "../lib/navigation";
import { ROLE_LABELS } from "../lib/roles";

const DRAWER_WIDTH = 272;

function isNavActive(pathname: string, path: string): boolean {
  if (path === "/resident" || path === "/admin" || path === "/maintenance" || path === "/security") {
    return pathname === path;
  }
  return pathname === path || pathname.startsWith(`${path}/`);
}

export default function SidebarLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = user ? getNavItems(user.role) : [];

  const drawerContent = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <Box
        component={motion.div}
        initial={slideInLeft.initial}
        animate={slideInLeft.animate}
        transition={defaultTransition}
        sx={{
          px: 2.5,
          py: 2.5,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Avatar
          sx={{
            width: 40,
            height: 40,
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            boxShadow: (theme) => `0 4px 14px ${alpha(theme.palette.primary.main, 0.35)}`,
          }}
        >
          <ApartmentIcon fontSize="small" />
        </Avatar>
        <Box>
          <Typography variant="subtitle1" fontWeight={700} lineHeight={1.2} letterSpacing="-0.02em">
            SocietyHub
          </Typography>
          <Typography variant="caption" color="text.secondary" fontWeight={500}>
            Operations platform
          </Typography>
        </Box>
      </Box>

      {user && (
        <Box sx={{ px: 2.5, py: 2 }}>
          <Typography variant="body2" fontWeight={600} noWrap>
            {user.full_name}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap display="block" sx={{ mb: 1 }}>
            {user.email}
          </Typography>
          <Chip
            label={ROLE_LABELS[user.role]}
            size="small"
            sx={{
              fontWeight: 600,
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              color: "primary.main",
              border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            }}
          />
        </Box>
      )}

      <Divider sx={{ opacity: 0.6 }} />

      <List sx={{ flexGrow: 1, px: 1, py: 2 }}>
        <Typography variant="overline" color="text.secondary" sx={{ px: 1.5, mb: 1, display: "block" }}>
          Navigation
        </Typography>
        {navItems.map((item, index) => {
          const active = isNavActive(location.pathname, item.path);
          return (
            <Box
              key={item.path}
              component={motion.div}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...defaultTransition, delay: index * 0.04 }}
            >
              <ListItemButton
                component={Link}
                to={item.path}
                selected={active}
                onClick={() => setMobileOpen(false)}
                sx={{
                  ...(active && {
                    boxShadow: (theme) => `0 1px 8px ${alpha(theme.palette.primary.main, 0.12)}`,
                  }),
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: active ? 600 : 500, fontSize: "0.875rem" }}
                />
              </ListItemButton>
            </Box>
          );
        })}
      </List>

      <Divider sx={{ opacity: 0.6 }} />
      <Box sx={{ p: 2 }}>
        <Button
          variant="outlined"
          color="inherit"
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={logout}
          sx={{ borderColor: "divider", borderRadius: 2, py: 1 }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (t) => t.zIndex.drawer + 1,
          display: { sm: "none" },
          bgcolor: (theme) => alpha(theme.palette.background.paper, 0.88),
          backdropFilter: "blur(12px)",
          color: "text.primary",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Toolbar>
          <IconButton edge="start" onClick={() => setMobileOpen(!mobileOpen)} aria-label="menu">
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" fontWeight={700} noWrap letterSpacing="-0.02em">
            SocietyHub
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: DRAWER_WIDTH }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              boxSizing: "border-box",
              borderRight: 1,
              borderColor: "divider",
            },
          }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              boxSizing: "border-box",
              borderRight: 1,
              borderColor: "divider",
              bgcolor: (theme) => alpha(theme.palette.background.paper, 0.94),
              backdropFilter: "blur(10px)",
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 3.5 },
          width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
          mt: { xs: 7, sm: 0 },
        }}
      >
        <PageTransition>
          <Outlet />
        </PageTransition>
      </Box>
    </Box>
  );
}
