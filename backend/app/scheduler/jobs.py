"""Jobs automaticos que rodam periodicamente."""

import logging

from app.database import SessionLocal
from app.services.pipeline import run_full_pipeline

logger = logging.getLogger(__name__)


def scheduled_pipeline_job():
    """Job que roda o pipeline completo a cada 6 horas."""
    logger.info("Iniciando pipeline automatico...")
    db = SessionLocal()
    try:
        result = run_full_pipeline(db)
        logger.info(
            f"Pipeline concluido: {result.products_found} produtos, "
            f"{result.videos_generated} videos gerados, "
            f"{len(result.errors)} erros"
        )
        if result.errors:
            for err in result.errors:
                logger.warning(f"  - {err}")
    except Exception as e:
        logger.error(f"Erro no pipeline automatico: {e}")
    finally:
        db.close()
