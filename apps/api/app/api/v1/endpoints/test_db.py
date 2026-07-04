from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.deps import get_db

router = APIRouter()


@router.get("/db-test", tags=["Database"])
async def db_test(db: Session = Depends(get_db)):
    return {
        "status": "database session created"
    }