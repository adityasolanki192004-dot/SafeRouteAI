from fastapi import APIRouter

from app.api.v1.endpoints.health import router as health_router
from app.api.v1.endpoints.test_db import router as test_db_router

router = APIRouter()

router.include_router(health_router)
router.include_router(test_db_router)