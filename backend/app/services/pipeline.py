"""Pipeline orquestrador - conecta todos os servicos.

Fluxo: Descoberta -> Analise -> Copywriting -> Video -> Entrega
"""

from sqlalchemy.orm import Session

from app.models.product import Product
from app.models.video import Video
from app.services.affiliate import generate_affiliate_link
from app.services.copywriter import generate_ad_copy
from app.services.trend_discovery import discover_trending_products
from app.services.video_generator import generate_video


class PipelineResult:
    def __init__(self, products_found: int, videos_generated: int, errors: list[str]):
        self.products_found = products_found
        self.videos_generated = videos_generated
        self.errors = errors


def run_full_pipeline(db: Session) -> PipelineResult:
    """Executa o pipeline completo: descoberta -> video -> link."""
    errors = []
    videos_generated = 0

    # 1. Descobrir produtos trending
    products = discover_trending_products(db)

    for product in products:
        if product.status == "ready":
            continue  # ja processado

        try:
            # 2. Gerar link de afiliado
            product.affiliate_link = generate_affiliate_link(product)
            product.status = "processing"
            db.commit()

            # 3. Gerar roteiro do anuncio
            copy = generate_ad_copy(product)

            # 4. Gerar video
            video_result = generate_video(product, copy)

            # 5. Salvar video no banco
            video = Video(
                product_id=product.id,
                title=f"Anuncio - {product.title}",
                script=copy.script,
                hashtags=copy.hashtags,
                video_url=video_result.video_url,
                video_path=video_result.video_path,
                thumbnail_url=video_result.thumbnail_url,
                duration_seconds=video_result.duration,
                status="ready",
                affiliate_link=product.affiliate_link,
            )
            db.add(video)

            # 6. Marcar produto como pronto
            product.status = "ready"
            db.commit()
            videos_generated += 1

        except Exception as e:
            errors.append(f"Erro no produto {product.id} ({product.title}): {str(e)}")
            product.status = "discovered"
            db.commit()

    return PipelineResult(
        products_found=len(products),
        videos_generated=videos_generated,
        errors=errors,
    )


def run_single_product_pipeline(db: Session, product_id: int) -> Video | None:
    """Executa pipeline para um produto especifico."""
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        return None

    product.affiliate_link = generate_affiliate_link(product)
    copy = generate_ad_copy(product)
    video_result = generate_video(product, copy)

    video = Video(
        product_id=product.id,
        title=f"Anuncio - {product.title}",
        script=copy.script,
        hashtags=copy.hashtags,
        video_url=video_result.video_url,
        video_path=video_result.video_path,
        thumbnail_url=video_result.thumbnail_url,
        duration_seconds=video_result.duration,
        status="ready",
        affiliate_link=product.affiliate_link,
    )
    db.add(video)
    product.status = "ready"
    db.commit()
    db.refresh(video)
    return video
