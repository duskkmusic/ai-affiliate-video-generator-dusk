from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.routers.auth import get_current_user
from app.services.pipeline import run_full_pipeline, run_single_product_pipeline

router = APIRouter(prefix="/api/pipeline", tags=["pipeline"])


class PipelineResponse(BaseModel):
    products_found: int
    videos_generated: int
    errors: list[str]


class SinglePipelineResponse(BaseModel):
    video_id: int | None
    status: str
    message: str


@router.post("/run", response_model=PipelineResponse)
def trigger_pipeline(db: Session = Depends(get_db), _current_user=Depends(get_current_user)):
    """Dispara o pipeline completo manualmente."""
    result = run_full_pipeline(db)
    return PipelineResponse(
        products_found=result.products_found,
        videos_generated=result.videos_generated,
        errors=result.errors,
    )


@router.post("/product/{product_id}", response_model=SinglePipelineResponse)
def trigger_single_pipeline(
    product_id: int,
    db: Session = Depends(get_db),
    _current_user=Depends(get_current_user),
):
    """Gera anuncio para um produto especifico."""
    video = run_single_product_pipeline(db, product_id)
    if not video:
        return SinglePipelineResponse(video_id=None, status="error", message="Produto nao encontrado")
    return SinglePipelineResponse(video_id=video.id, status="ready", message="Video gerado com sucesso!")
