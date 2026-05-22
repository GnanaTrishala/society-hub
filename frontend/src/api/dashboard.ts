import type {
  AdminAnalytics,
  AdminOverview,
  MaintenanceOverview,
  ResidentOverview,
} from "../types/dashboard";
import type { MaintenanceRequest } from "../types/maintenance";
import { apiClient } from "./client";

export async function getResidentOverview(): Promise<ResidentOverview> {
  const { data } = await apiClient.get<ResidentOverview>("/dashboard/resident/overview");
  return data;
}

export async function getResidentRecentRequests(): Promise<MaintenanceRequest[]> {
  const { data } = await apiClient.get<MaintenanceRequest[]>(
    "/dashboard/resident/recent-requests",
  );
  return data;
}

export async function getAdminOverview(): Promise<AdminOverview> {
  const { data } = await apiClient.get<AdminOverview>("/dashboard/admin/overview");
  return data;
}

export async function getAdminAnalytics(): Promise<AdminAnalytics> {
  const { data } = await apiClient.get<AdminAnalytics>("/dashboard/admin/analytics");
  return data;
}

export async function getMaintenanceOverview(): Promise<MaintenanceOverview> {
  const { data } = await apiClient.get<MaintenanceOverview>(
    "/dashboard/maintenance/overview",
  );
  return data;
}
