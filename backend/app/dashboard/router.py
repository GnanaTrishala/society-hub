from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dashboard.schemas import (
    AdminAnalyticsResponse,
    AdminOverviewResponse,
    MaintenanceOverviewResponse,
    ResidentOverviewResponse,
)
from app.dashboard.service import (
    get_admin_analytics,
    get_admin_overview,
    get_maintenance_overview,
    get_resident_overview,
    get_resident_recent_requests,
)
from app.database import get_db
from app.maintenance.dependencies import require_roles
from app.maintenance.schemas import MaintenanceRequestResponse
from app.models.user import User, UserRole

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

require_resident = require_roles(UserRole.RESIDENT)
require_admin = require_roles(UserRole.ADMIN)
require_maintenance = require_roles(UserRole.MAINTENANCE)


@router.get("/resident/overview", response_model=ResidentOverviewResponse)
def resident_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_resident),
) -> ResidentOverviewResponse:
    data = get_resident_overview(db, current_user.id)
    return ResidentOverviewResponse(**data)


@router.get("/resident/recent-requests", response_model=list[MaintenanceRequestResponse])
def resident_recent_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_resident),
) -> list[MaintenanceRequestResponse]:
    return get_resident_recent_requests(db, current_user.id)


@router.get("/admin/overview", response_model=AdminOverviewResponse)
def admin_overview(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> AdminOverviewResponse:
    data = get_admin_overview(db)
    return AdminOverviewResponse(**data)


@router.get("/admin/analytics", response_model=AdminAnalyticsResponse)
def admin_analytics(
    db: Session = Depends(get_db),
    _: User = Depends(require_admin),
) -> AdminAnalyticsResponse:
    return AdminAnalyticsResponse(**get_admin_analytics(db))


@router.get("/maintenance/overview", response_model=MaintenanceOverviewResponse)
def maintenance_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_maintenance),
) -> MaintenanceOverviewResponse:
    data = get_maintenance_overview(db, current_user.id)
    return MaintenanceOverviewResponse(**data)
