from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.trend import Trend
from app.routers.auth import get_current_user

router = APIRouter(prefix="/api/trends", tags=["trends"])


class TrendResponse(BaseModel):
    id: int
    keyword: str
    platform: str
    category: str | None
    volume: int
    growth_rate: float
    related_products: list

    class Config:
        from_attributes = True


@router.get("/", response_model=list[TrendResponse])
def list_trends(
    platform: str | None = None,
    limit: int = Query(default=20, le=100),
    db: Session = Depends(get_db),
    _current_user=Depends(get_current_user),
):
    query = db.query(Trend).order_by(Trend.volume.desc())
    if platform:
        query = query.filter(Trend.platform == platform)
    return query.limit(limit).all()
