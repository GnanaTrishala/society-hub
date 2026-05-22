import type { UserRole } from "../types/auth";

export const ROLE_DASHBOARD_PATHS: Record<UserRole, string> = {
  resident: "/resident",
  admin: "/admin",
  maintenance: "/maintenance",
  security: "/security",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  resident: "Resident",
  admin: "Admin",
  maintenance: "Maintenance",
  security: "Security",
};

export function getDashboardPath(role: UserRole): string {
  return ROLE_DASHBOARD_PATHS[role];
}
