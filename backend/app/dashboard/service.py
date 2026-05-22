from datetime import UTC, datetime, timedelta

from sqlalchemy import func
from sqlalchemy.orm import Session, joinedload

from app.dashboard.schemas import (
    AnnouncementPreview,
    IssueCount,
    MonthlyCount,
    StaffPerformance,
    StatusCount,
)
from app.models.maintenance_request import (
    MaintenanceRequest,
    Priority,
    RequestStatus,
)
from app.models.user import User, UserRole

PENDING_STATUSES = (
    RequestStatus.PENDING,
    RequestStatus.ASSIGNED,
    RequestStatus.IN_PROGRESS,
)

MOCK_ANNOUNCEMENTS = [
    AnnouncementPreview(
        id=1,
        title="Water supply maintenance",
        summary="Scheduled maintenance on Block A water lines this Saturday 9 AM–12 PM.",
        posted_at=datetime.now(UTC) - timedelta(days=1),
    ),
    AnnouncementPreview(
        id=2,
        title="Society meeting reminder",
        summary="Monthly residents meeting on Sunday at the community hall at 5 PM.",
        posted_at=datetime.now(UTC) - timedelta(days=3),
    ),
    AnnouncementPreview(
        id=3,
        title="Parking guidelines update",
        summary="Please ensure guest vehicles are registered at the security desk.",
        posted_at=datetime.now(UTC) - timedelta(days=5),
    ),
]


def _count_by_status(db: Session, base_filter) -> list[StatusCount]:
    rows = (
        db.query(MaintenanceRequest.status, func.count(MaintenanceRequest.id))
        .filter(base_filter)
        .group_by(MaintenanceRequest.status)
        .all()
    )
    return [StatusCount(status=status, count=count) for status, count in rows]


def get_resident_overview(db: Session, resident_id: int) -> dict:
    base = MaintenanceRequest.resident_id == resident_id

    total = db.query(func.count(MaintenanceRequest.id)).filter(base).scalar() or 0
    pending = (
        db.query(func.count(MaintenanceRequest.id))
        .filter(base, MaintenanceRequest.status.in_(PENDING_STATUSES))
        .scalar()
        or 0
    )
    completed = (
        db.query(func.count(MaintenanceRequest.id))
        .filter(base, MaintenanceRequest.status == RequestStatus.COMPLETED)
        .scalar()
        or 0
    )

    return {
        "total_complaints": total,
        "pending_complaints": pending,
        "completed_complaints": completed,
        "status_summary": _count_by_status(db, base),
        "announcements": MOCK_ANNOUNCEMENTS,
    }


def get_resident_recent_requests(
    db: Session,
    resident_id: int,
    limit: int = 5,
) -> list[MaintenanceRequest]:
    return (
        db.query(MaintenanceRequest)
        .options(
            joinedload(MaintenanceRequest.resident),
            joinedload(MaintenanceRequest.assigned_staff),
        )
        .filter(MaintenanceRequest.resident_id == resident_id)
        .order_by(MaintenanceRequest.created_at.desc())
        .limit(limit)
        .all()
    )


def get_admin_overview(db: Session, activity_limit: int = 8) -> dict:
    total_residents = (
        db.query(func.count(User.id)).filter(User.role == UserRole.RESIDENT).scalar() or 0
    )
    total_requests = db.query(func.count(MaintenanceRequest.id)).scalar() or 0
    pending_requests = (
        db.query(func.count(MaintenanceRequest.id))
        .filter(MaintenanceRequest.status.in_(PENDING_STATUSES))
        .scalar()
        or 0
    )
    completed_requests = (
        db.query(func.count(MaintenanceRequest.id))
        .filter(MaintenanceRequest.status == RequestStatus.COMPLETED)
        .scalar()
        or 0
    )
    urgent_requests = (
        db.query(func.count(MaintenanceRequest.id))
        .filter(MaintenanceRequest.priority == Priority.URGENT)
        .filter(MaintenanceRequest.status.in_(PENDING_STATUSES))
        .scalar()
        or 0
    )

    recent_activity = (
        db.query(MaintenanceRequest)
        .options(
            joinedload(MaintenanceRequest.resident),
            joinedload(MaintenanceRequest.assigned_staff),
        )
        .order_by(MaintenanceRequest.updated_at.desc())
        .limit(activity_limit)
        .all()
    )

    return {
        "total_residents": total_residents,
        "total_requests": total_requests,
        "pending_requests": pending_requests,
        "completed_requests": completed_requests,
        "urgent_requests": urgent_requests,
        "recent_activity": recent_activity,
    }


def get_admin_analytics(db: Session, months: int = 6) -> dict:
    by_issue = (
        db.query(MaintenanceRequest.issue_type, func.count(MaintenanceRequest.id))
        .group_by(MaintenanceRequest.issue_type)
        .all()
    )
    by_status = (
        db.query(MaintenanceRequest.status, func.count(MaintenanceRequest.id))
        .group_by(MaintenanceRequest.status)
        .all()
    )

    month_bucket = func.to_char(MaintenanceRequest.created_at, "YYYY-MM")
    cutoff = datetime.now(UTC) - timedelta(days=months * 31)

    monthly_rows = (
        db.query(month_bucket.label("month"), func.count(MaintenanceRequest.id))
        .filter(MaintenanceRequest.created_at >= cutoff)
        .group_by(month_bucket)
        .order_by(month_bucket)
        .all()
    )

    total_requests = sum(count for _, count in by_status)
    completed = sum(
        count for status, count in by_status if status == RequestStatus.COMPLETED
    )
    completion_rate = round((completed / total_requests) * 100, 1) if total_requests else 0.0

    maintenance_staff = (
        db.query(User.id, User.full_name)
        .filter(User.role == UserRole.MAINTENANCE)
        .all()
    )
    staff_performance: list[StaffPerformance] = []
    for staff_id, staff_name in maintenance_staff:
        base = MaintenanceRequest.assigned_staff_id == staff_id
        assigned = db.query(func.count(MaintenanceRequest.id)).filter(base).scalar() or 0
        if assigned == 0:
            continue
        completed_count = (
            db.query(func.count(MaintenanceRequest.id))
            .filter(base, MaintenanceRequest.status == RequestStatus.COMPLETED)
            .scalar()
            or 0
        )
        staff_performance.append(
            StaffPerformance(
                staff_id=staff_id,
                staff_name=staff_name,
                assigned=assigned,
                completed=completed_count,
            )
        )
    staff_performance.sort(key=lambda s: s.assigned, reverse=True)

    return {
        "by_issue_type": [
            IssueCount(issue_type=issue_type, count=count) for issue_type, count in by_issue
        ],
        "by_status": [StatusCount(status=status, count=count) for status, count in by_status],
        "monthly_counts": [
            MonthlyCount(month=month, count=count) for month, count in monthly_rows
        ],
        "staff_performance": staff_performance,
        "completion_rate": completion_rate,
    }


def get_maintenance_overview(db: Session, staff_id: int, limit: int = 8) -> dict:
    base = MaintenanceRequest.assigned_staff_id == staff_id

    assigned_tasks = db.query(func.count(MaintenanceRequest.id)).filter(base).scalar() or 0
    completed_tasks = (
        db.query(func.count(MaintenanceRequest.id))
        .filter(base, MaintenanceRequest.status == RequestStatus.COMPLETED)
        .scalar()
        or 0
    )
    pending_assignments = (
        db.query(func.count(MaintenanceRequest.id))
        .filter(
            base,
            MaintenanceRequest.status.in_(
                (RequestStatus.ASSIGNED, RequestStatus.IN_PROGRESS)
            ),
        )
        .scalar()
        or 0
    )

    recent_updates = (
        db.query(MaintenanceRequest)
        .options(
            joinedload(MaintenanceRequest.resident),
            joinedload(MaintenanceRequest.assigned_staff),
        )
        .filter(base)
        .order_by(MaintenanceRequest.updated_at.desc())
        .limit(limit)
        .all()
    )

    return {
        "assigned_tasks": assigned_tasks,
        "completed_tasks": completed_tasks,
        "pending_assignments": pending_assignments,
        "recent_updates": recent_updates,
    }
