import type { IssueType, MaintenanceRequest, RequestStatus } from "./maintenance";

export interface AnnouncementPreview {
  id: number;
  title: string;
  summary: string;
  posted_at: string;
}

export interface StatusCount {
  status: RequestStatus;
  count: number;
}

export interface IssueCount {
  issue_type: IssueType;
  count: number;
}

export interface MonthlyCount {
  month: string;
  count: number;
}

export interface ResidentOverview {
  total_complaints: number;
  pending_complaints: number;
  completed_complaints: number;
  status_summary: StatusCount[];
  announcements: AnnouncementPreview[];
}

export interface AdminOverview {
  total_residents: number;
  total_requests: number;
  pending_requests: number;
  completed_requests: number;
  urgent_requests: number;
  recent_activity: MaintenanceRequest[];
}

export interface StaffPerformance {
  staff_id: number;
  staff_name: string;
  assigned: number;
  completed: number;
}

export interface AdminAnalytics {
  by_issue_type: IssueCount[];
  by_status: StatusCount[];
  monthly_counts: MonthlyCount[];
  staff_performance: StaffPerformance[];
  completion_rate: number;
}

export interface MaintenanceOverview {
  assigned_tasks: number;
  completed_tasks: number;
  pending_assignments: number;
  recent_updates: MaintenanceRequest[];
}
