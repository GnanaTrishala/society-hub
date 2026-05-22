import BuildIcon from "@mui/icons-material/Build";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PostAddIcon from "@mui/icons-material/PostAdd";
import type { ReactNode } from "react";

import type { UserRole } from "../types/auth";

export interface NavItem {
  label: string;
  path: string;
  icon: ReactNode;
}

export function getNavItems(role: UserRole): NavItem[] {
  const dashboard = {
    resident: { label: "Dashboard", path: "/resident", icon: <DashboardIcon /> },
    admin: { label: "Dashboard", path: "/admin", icon: <DashboardIcon /> },
    maintenance: { label: "Dashboard", path: "/maintenance", icon: <DashboardIcon /> },
    security: { label: "Dashboard", path: "/security", icon: <DashboardIcon /> },
  }[role];

  const items: NavItem[] = [dashboard];

  if (role === "resident") {
    items.push(
      { label: "My Requests", path: "/resident/requests", icon: <ListAltIcon /> },
      { label: "New Request", path: "/resident/requests/new", icon: <PostAddIcon /> },
    );
  }

  if (role === "admin") {
    items.push({
      label: "All Complaints",
      path: "/admin/complaints",
      icon: <BuildIcon />,
    });
  }

  if (role === "maintenance") {
    items.push({
      label: "Assigned Tasks",
      path: "/maintenance/tasks",
      icon: <BuildIcon />,
    });
  }

  return items;
}
