import type {
  MaintenanceListParams,
  MaintenanceListResponse,
  MaintenanceRequest,
  MaintenanceRequestCreate,
  RequestStatus,
  StaffBrief,
} from "../types/maintenance";
import { apiClient } from "./client";

export async function createRequest(
  payload: MaintenanceRequestCreate,
): Promise<MaintenanceRequest> {
  const { data } = await apiClient.post<MaintenanceRequest>("/maintenance", payload);
  return data;
}

export async function getMyRequests(): Promise<MaintenanceRequest[]> {
  const { data } = await apiClient.get<MaintenanceRequest[]>("/maintenance/my-requests");
  return data;
}

export async function getRequest(id: number): Promise<MaintenanceRequest> {
  const { data } = await apiClient.get<MaintenanceRequest>(`/maintenance/${id}`);
  return data;
}

export async function listAllRequests(
  params: MaintenanceListParams,
): Promise<MaintenanceListResponse> {
  const { data } = await apiClient.get<MaintenanceListResponse>("/maintenance", { params });
  return data;
}

export async function getAssignedRequests(): Promise<MaintenanceRequest[]> {
  const { data } = await apiClient.get<MaintenanceRequest[]>("/maintenance/assigned/me");
  return data;
}

export async function getMaintenanceStaff(): Promise<StaffBrief[]> {
  const { data } = await apiClient.get<StaffBrief[]>("/maintenance/staff");
  return data;
}

export async function assignRequest(
  id: number,
  assignedStaffId: number,
): Promise<MaintenanceRequest> {
  const { data } = await apiClient.patch<MaintenanceRequest>(
    `/maintenance/${id}/assign`,
    { assigned_staff_id: assignedStaffId },
  );
  return data;
}

export async function updateRequestStatus(
  id: number,
  status: RequestStatus,
): Promise<MaintenanceRequest> {
  const { data } = await apiClient.patch<MaintenanceRequest>(
    `/maintenance/${id}/status`,
    { status },
  );
  return data;
}

export async function startProgress(id: number): Promise<MaintenanceRequest> {
  const { data } = await apiClient.patch<MaintenanceRequest>(
    `/maintenance/${id}/progress`,
  );
  return data;
}

export async function completeRequest(id: number): Promise<MaintenanceRequest> {
  const { data } = await apiClient.patch<MaintenanceRequest>(
    `/maintenance/${id}/complete`,
  );
  return data;
}
