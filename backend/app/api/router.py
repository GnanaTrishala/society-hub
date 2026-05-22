from fastapi import APIRouter

from app.auth.router import router as auth_router
from app.dashboard.router import router as dashboard_router
from app.maintenance.router import router as maintenance_router

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(auth_router)
api_router.include_router(maintenance_router)
api_router.include_router(dashboard_router)
