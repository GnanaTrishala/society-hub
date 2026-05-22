from datetime import datetime

from pydantic import BaseModel

from app.maintenance.schemas import MaintenanceRequestResponse
from app.models.maintenance_request import IssueType, RequestStatus


class AnnouncementPreview(BaseModel):
    id: int
    title: str
    summary: str
    posted_at: datetime


class StatusCount(BaseModel):
    status: RequestStatus
    count: int


class IssueCount(BaseModel):
    issue_type: IssueType
    count: int


class MonthlyCount(BaseModel):
    month: str
    count: int


class ResidentOverviewResponse(BaseModel):
    total_complaints: int
    pending_complaints: int
    completed_complaints: int
    status_summary: list[StatusCount]
    announcements: list[AnnouncementPreview]


class AdminOverviewResponse(BaseModel):
    total_residents: int
    total_requests: int
    pending_requests: int
    completed_requests: int
    urgent_requests: int
    recent_activity: list[MaintenanceRequestResponse]


class StaffPerformance(BaseModel):
    staff_id: int
    staff_name: str
    assigned: int
    completed: int


class AdminAnalyticsResponse(BaseModel):
    by_issue_type: list[IssueCount]
    by_status: list[StatusCount]
    monthly_counts: list[MonthlyCount]
    staff_performance: list[StaffPerformance] = []
    completion_rate: float = 0.0


class MaintenanceOverviewResponse(BaseModel):
    assigned_tasks: int
    completed_tasks: int
    pending_assignments: int
    recent_updates: list[MaintenanceRequestResponse]
