from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import FileResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.video import Video
from app.routers.auth import get_current_user

router = APIRouter(prefix="/api/videos", tags=["videos"])


class VideoResponse(BaseModel):
    id: int
    product_id: int
    title: str
    script: str | None
    hashtags: str | None
    video_url: str | None
    thumbnail_url: str | None
    format: str
    duration_seconds: int
    status: str
    affiliate_link: str | None

    class Config:
        from_attributes = True


@router.get("/", response_model=list[VideoResponse])
def list_videos(
    status: str | None = None,
    limit: int = Query(default=20, le=100),
    db: Session = Depends(get_db),
    _current_user=Depends(get_current_user),
):
    query = db.query(Video).order_by(Video.created_at.desc())
    if status:
        query = query.filter(Video.status == status)
    return query.limit(limit).all()


@router.get("/ready", response_model=list[VideoResponse])
def list_ready_videos(
    limit: int = Query(default=20, le=100),
    db: Session = Depends(get_db),
    _current_user=Depends(get_current_user),
):
    """Videos prontos para postar."""
    return (
        db.query(Video)
        .filter(Video.status == "ready")
        .order_by(Video.created_at.desc())
        .limit(limit)
        .all()
    )


@router.get("/{video_id}", response_model=VideoResponse)
def get_video(video_id: int, db: Session = Depends(get_db), _current_user=Depends(get_current_user)):
    video = db.query(Video).filter(Video.id == video_id).first()
    if not video:
        raise HTTPException(status_code=404, detail="Video nao encontrado")
    return video


@router.get("/{video_id}/download")
def download_video(video_id: int, db: Session = Depends(get_db), _current_user=Depends(get_current_user)):
    video = db.query(Video).filter(Video.id == video_id).first()
    if not video:
        raise HTTPException(status_code=404, detail="Video nao encontrado")
    if not video.video_path:
        raise HTTPException(status_code=400, detail="Video ainda nao foi gerado")
    return FileResponse(video.video_path, media_type="video/mp4", filename=f"dusk_{video.id}.mp4")


@router.delete("/{video_id}")
def delete_video(video_id: int, db: Session = Depends(get_db), _current_user=Depends(get_current_user)):
    video = db.query(Video).filter(Video.id == video_id).first()
    if not video:
        raise HTTPException(status_code=404, detail="Video nao encontrado")
    db.delete(video)
    db.commit()
    return {"detail": "Video removido"}
