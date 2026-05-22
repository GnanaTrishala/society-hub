from datetime import datetime

from pydantic import BaseModel, Field, field_validator

from app.models.maintenance_request import IssueType, Priority, RequestStatus


class MaintenanceRequestCreate(BaseModel):
    title: str = Field(min_length=3, max_length=255)
    description: str = Field(min_length=10, max_length=5000)
    flat_number: str | None = Field(default=None, max_length=50)
    building_name: str | None = Field(default=None, max_length=100)
    issue_type: IssueType
    priority: Priority = Priority.MEDIUM

    @field_validator("title", "description", "flat_number", "building_name", mode="before")
    @classmethod
    def strip_strings(cls, value: str | None) -> str | None:
        if isinstance(value, str):
            stripped = value.strip()
            return stripped or None
        return value


class MaintenanceRequestAssign(BaseModel):
    assigned_staff_id: int


class MaintenanceRequestStatusUpdate(BaseModel):
    status: RequestStatus


class ResidentBrief(BaseModel):
    id: int
    full_name: str
    email: str

    model_config = {"from_attributes": True}


class StaffBrief(BaseModel):
    id: int
    full_name: str
    email: str

    model_config = {"from_attributes": True}


class MaintenanceRequestResponse(BaseModel):
    id: int
    title: str
    description: str
    flat_number: str
    building_name: str
    issue_type: IssueType
    priority: Priority
    assigned_staff_id: int | None
    status: RequestStatus
    resident_id: int
    created_at: datetime
    updated_at: datetime
    resident: ResidentBrief | None = None
    assigned_staff: StaffBrief | None = None

    model_config = {"from_attributes": True}


class MaintenanceRequestListResponse(BaseModel):
    items: list[MaintenanceRequestResponse]
    total: int
    page: int
    page_size: int
