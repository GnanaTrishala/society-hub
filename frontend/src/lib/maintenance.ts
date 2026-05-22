import type { IssueType, Priority, RequestStatus } from "../types/maintenance";

export const ISSUE_TYPES: { value: IssueType; label: string }[] = [
  { value: "plumbing", label: "Plumbing" },
  { value: "electrical", label: "Electrical" },
  { value: "cleaning", label: "Cleaning" },
  { value: "elevator", label: "Elevator" },
  { value: "security", label: "Security" },
  { value: "water_leakage", label: "Water Leakage" },
  { value: "internet", label: "Internet" },
];

export const PRIORITIES: { value: Priority; label: string }[] = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

export const STATUSES: { value: RequestStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "assigned", label: "Assigned" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "rejected", label: "Rejected" },
];

export const STATUS_COLORS: Record<
  RequestStatus,
  "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning"
> = {
  pending: "warning",
  assigned: "info",
  in_progress: "primary",
  completed: "success",
  rejected: "error",
};

export const PRIORITY_COLORS: Record<
  Priority,
  "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning"
> = {
  low: "default",
  medium: "info",
  high: "warning",
  urgent: "error",
};
