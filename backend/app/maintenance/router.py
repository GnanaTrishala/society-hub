from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.maintenance.dependencies import require_roles
from app.maintenance.schemas import (
    MaintenanceRequestAssign,
    MaintenanceRequestCreate,
    MaintenanceRequestListResponse,
    MaintenanceRequestResponse,
    MaintenanceRequestStatusUpdate,
    StaffBrief,
)
from app.maintenance.service import (
    assign_staff,
    complete_request,
    create_request,
    start_progress,
    ensure_resident_owns,
    get_assigned_requests,
    get_maintenance_staff,
    get_request_by_id,
    get_resident_requests,
    list_requests,
    update_status,
)
from app.models.maintenance_request import IssueType, Priority, RequestStatus
from app.models.user import User, UserRole

router = APIRouter(prefix="/maintenance", tags=["maintenance"])

require_resident = require_roles(UserRole.RESIDENT)
require_admin = require_roles(UserRole.ADMIN)
require_maintenance = require_roles(UserRole.MAINTENANCE)


@router.post(
    "",
    response_model=MaintenanceRequestResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_maintenance_request(
    data: MaintenanceRequestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_resident),
) -> MaintenanceRequestResponse:
    request = create_request(db, resident=current_user, data=data)
    return request


@router.get("/my-requests", response_model=list[MaintenanceRequestResponse])
def list_my_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_resident),
) -> list[MaintenanceRequestResponse]:
    return get_resident_requests(db, current_user.id)


@router.get("/assigned/me", response_model=list[MaintenanceRequestResponse])
def list_assigned_to_me(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_maintenance),
) -> list[MaintenanceRequestResponse]:
    return get_assigned_requests(db, current_user.id)


@router.get("/staff", response_model=list[StaffBrief])
def list_maintenance_staff(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> list[StaffBrief]:
    return get_maintenance_staff(db)


@router.get("", response_model=MaintenanceRequestListResponse)
def list_all_requests(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
    status_filter: RequestStatus | None = Query(default=None, alias="status"),
    priority: Priority | None = Query(default=None),
    issue_type: IssueType | None = Query(default=None),
    search: str | None = Query(default=None, max_length=100),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
) -> MaintenanceRequestListResponse:
    items, total = list_requests(
        db,
        status_filter=status_filter,
        priority_filter=priority,
        issue_type_filter=issue_type,
        search=search,
        page=page,
        page_size=page_size,
    )
    return MaintenanceRequestListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
    )


@router.get("/{request_id}", response_model=MaintenanceRequestResponse)
def get_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_resident),
) -> MaintenanceRequestResponse:
    request = get_request_by_id(db, request_id)
    if not request:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Request not found")

    ensure_resident_owns(request, current_user.id)
    return request


@router.patch("/{request_id}/assign", response_model=MaintenanceRequestResponse)
def assign_request(
    request_id: int,
    data: MaintenanceRequestAssign,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> MaintenanceRequestResponse:
    request = get_request_by_id(db, request_id)
    if not request:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Request not found")

    return assign_staff(db, request=request, staff_id=data.assigned_staff_id)


@router.patch("/{request_id}/status", response_model=MaintenanceRequestResponse)
def update_request_status(
    request_id: int,
    data: MaintenanceRequestStatusUpdate,
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> MaintenanceRequestResponse:
    request = get_request_by_id(db, request_id)
    if not request:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Request not found")

    return update_status(db, request=request, new_status=data.status)


@router.patch("/{request_id}/progress", response_model=MaintenanceRequestResponse)
def start_maintenance_progress(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_maintenance),
) -> MaintenanceRequestResponse:
    request = get_request_by_id(db, request_id)
    if not request:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Request not found")

    return start_progress(db, request=request, staff=current_user)


@router.patch("/{request_id}/complete", response_model=MaintenanceRequestResponse)
def complete_maintenance_request(
    request_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_maintenance),
) -> MaintenanceRequestResponse:
    request = get_request_by_id(db, request_id)
    if not request:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Request not found")

    return complete_request(db, request=request, staff=current_user)
