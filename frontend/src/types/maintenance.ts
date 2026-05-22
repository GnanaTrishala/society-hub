export type IssueType =
  | "plumbing"
  | "electrical"
  | "cleaning"
  | "elevator"
  | "security"
  | "water_leakage"
  | "internet";

export type Priority = "low" | "medium" | "high" | "urgent";

export type RequestStatus =
  | "pending"
  | "assigned"
  | "in_progress"
  | "completed"
  | "rejected";

export interface UserBrief {
  id: number;
  full_name: string;
  email: string;
}

export interface MaintenanceRequest {
  id: number;
  title: string;
  description: string;
  flat_number: string;
  building_name: string;
  issue_type: IssueType;
  priority: Priority;
  assigned_staff_id: number | null;
  status: RequestStatus;
  resident_id: number;
  created_at: string;
  updated_at: string;
  resident?: UserBrief | null;
  assigned_staff?: UserBrief | null;
}

export interface MaintenanceRequestCreate {
  title: string;
  description: string;
  flat_number?: string;
  building_name?: string;
  issue_type: IssueType;
  priority: Priority;
}

export interface MaintenanceListParams {
  status?: RequestStatus;
  priority?: Priority;
  issue_type?: IssueType;
  search?: string;
  page?: number;
  page_size?: number;
}

export interface MaintenanceListResponse {
  items: MaintenanceRequest[];
  total: number;
  page: number;
  page_size: number;
}

export interface StaffBrief {
  id: number;
  full_name: string;
  email: string;
}
