from datetime import UTC, datetime

from fastapi import HTTPException, status
from sqlalchemy import or_
from sqlalchemy.orm import Session, joinedload

from app.models.maintenance_request import (
    IssueType,
    MaintenanceRequest,
    Priority,
    RequestStatus,
)
from app.models.user import User, UserRole
from app.maintenance.schemas import MaintenanceRequestCreate


def create_request(
    db: Session,
    *,
    resident: User,
    data: MaintenanceRequestCreate,
) -> MaintenanceRequest:
    flat_number = data.flat_number or resident.apartment_number
    building_name = data.building_name or resident.building_name

    if not flat_number or not building_name:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="flat_number and building_name are required",
        )

    request = MaintenanceRequest(
        title=data.title,
        description=data.description,
        flat_number=flat_number,
        building_name=building_name,
        issue_type=data.issue_type,
        priority=data.priority,
        resident_id=resident.id,
        status=RequestStatus.PENDING,
    )
    db.add(request)
    db.commit()
    db.refresh(request)
    return get_request_by_id(db, request.id)


def get_request_by_id(db: Session, request_id: int) -> MaintenanceRequest | None:
    return (
        db.query(MaintenanceRequest)
        .options(
            joinedload(MaintenanceRequest.resident),
            joinedload(MaintenanceRequest.assigned_staff),
        )
        .filter(MaintenanceRequest.id == request_id)
        .first()
    )


def get_resident_requests(db: Session, resident_id: int) -> list[MaintenanceRequest]:
    return (
        db.query(MaintenanceRequest)
        .options(
            joinedload(MaintenanceRequest.resident),
            joinedload(MaintenanceRequest.assigned_staff),
        )
        .filter(MaintenanceRequest.resident_id == resident_id)
        .order_by(MaintenanceRequest.created_at.desc())
        .all()
    )


def get_assigned_requests(db: Session, staff_id: int) -> list[MaintenanceRequest]:
    return (
        db.query(MaintenanceRequest)
        .options(
            joinedload(MaintenanceRequest.resident),
            joinedload(MaintenanceRequest.assigned_staff),
        )
        .filter(MaintenanceRequest.assigned_staff_id == staff_id)
        .order_by(MaintenanceRequest.created_at.desc())
        .all()
    )


def list_requests(
    db: Session,
    *,
    status_filter: RequestStatus | None = None,
    priority_filter: Priority | None = None,
    issue_type_filter: IssueType | None = None,
    search: str | None = None,
    page: int = 1,
    page_size: int = 10,
) -> tuple[list[MaintenanceRequest], int]:
    query = db.query(MaintenanceRequest).options(
        joinedload(MaintenanceRequest.resident),
        joinedload(MaintenanceRequest.assigned_staff),
    )

    if status_filter:
        query = query.filter(MaintenanceRequest.status == status_filter)
    if priority_filter:
        query = query.filter(MaintenanceRequest.priority == priority_filter)
    if issue_type_filter:
        query = query.filter(MaintenanceRequest.issue_type == issue_type_filter)
    if search:
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                MaintenanceRequest.title.ilike(term),
                MaintenanceRequest.description.ilike(term),
                MaintenanceRequest.flat_number.ilike(term),
                MaintenanceRequest.building_name.ilike(term),
            )
        )

    total = query.count()
    items = (
        query.order_by(MaintenanceRequest.created_at.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )
    return items, total


def assign_staff(
    db: Session,
    *,
    request: MaintenanceRequest,
    staff_id: int,
) -> MaintenanceRequest:
    staff = db.query(User).filter(User.id == staff_id).first()
    if not staff or staff.role != UserRole.MAINTENANCE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid maintenance staff member",
        )

    request.assigned_staff_id = staff_id
    request.status = RequestStatus.ASSIGNED
    request.updated_at = datetime.now(UTC)
    db.commit()
    db.refresh(request)
    return get_request_by_id(db, request.id)


def update_status(
    db: Session,
    *,
    request: MaintenanceRequest,
    new_status: RequestStatus,
) -> MaintenanceRequest:
    request.status = new_status
    request.updated_at = datetime.now(UTC)
    db.commit()
    db.refresh(request)
    return get_request_by_id(db, request.id)


def start_progress(
    db: Session,
    *,
    request: MaintenanceRequest,
    staff: User,
) -> MaintenanceRequest:
    if request.assigned_staff_id != staff.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update requests assigned to you",
        )

    if request.status in (RequestStatus.COMPLETED, RequestStatus.REJECTED):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot start work on a {request.status.value} request",
        )

    request.status = RequestStatus.IN_PROGRESS
    request.updated_at = datetime.now(UTC)
    db.commit()
    db.refresh(request)
    return get_request_by_id(db, request.id)


def complete_request(
    db: Session,
    *,
    request: MaintenanceRequest,
    staff: User,
) -> MaintenanceRequest:
    if request.assigned_staff_id != staff.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only complete requests assigned to you",
        )

    if request.status == RequestStatus.COMPLETED:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Request is already completed",
        )

    request.status = RequestStatus.COMPLETED
    request.updated_at = datetime.now(UTC)
    db.commit()
    db.refresh(request)
    return get_request_by_id(db, request.id)


def get_maintenance_staff(db: Session) -> list[User]:
    return (
        db.query(User)
        .filter(User.role == UserRole.MAINTENANCE)
        .order_by(User.full_name)
        .all()
    )


def ensure_resident_owns(request: MaintenanceRequest, resident_id: int) -> None:
    if request.resident_id != resident_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only access your own requests",
        )
