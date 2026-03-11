"""Servico de geracao de video com IA.

Em modo mock: retorna video placeholder.
Em modo live: usa Runway ML para gerar video do anuncio.
"""

import os

from app.config import settings
from app.models.product import Product
from app.services.copywriter import CopywriterResult

VIDEOS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "generated_videos")
os.makedirs(VIDEOS_DIR, exist_ok=True)


class VideoResult:
    def __init__(self, video_url: str, video_path: str | None, thumbnail_url: str, duration: int):
        self.video_url = video_url
        self.video_path = video_path
        self.thumbnail_url = thumbnail_url
        self.duration = duration


def generate_video(product: Product, copy: CopywriterResult) -> VideoResult:
    """Gera video de anuncio para um produto."""
    if settings.is_mock:
        return _mock_generate(product, copy)
    return _live_generate(product, copy)


def _mock_generate(product: Product, copy: CopywriterResult) -> VideoResult:
    # Em mock, criamos um arquivo de texto simulando o video
    mock_file = os.path.join(VIDEOS_DIR, f"mock_video_{product.id}.txt")
    with open(mock_file, "w", encoding="utf-8") as f:
        f.write(f"=== VIDEO MOCK - {product.title} ===\n")
        f.write(f"Formato: 9:16 (1080x1920)\n")
        f.write(f"Duracao: 30s\n\n")
        f.write(f"--- ROTEIRO ---\n{copy.script}\n\n")
        f.write(f"--- HASHTAGS ---\n{copy.hashtags}\n\n")
        f.write(f"--- PRODUTO ---\n")
        f.write(f"Preco: R${product.price:.2f}\n")
        f.write(f"Imagens: {product.images}\n")

    return VideoResult(
        video_url=f"/api/videos/mock/{product.id}",
        video_path=mock_file,
        thumbnail_url=product.images[0] if product.images else "https://placehold.co/1080x1920/1a1a2e/e94560?text=Video+Preview",
        duration=30,
    )


def _live_generate(product: Product, copy: CopywriterResult) -> VideoResult:
    # TODO: Implementar com Runway ML API
    # 1. Enviar imagens do produto + roteiro para Runway ML
    # 2. Configurar formato 9:16 (vertical)
    # 3. Adicionar texto overlay com preco e CTA
    # 4. Aguardar geracao (async)
    # 5. Baixar video gerado e salvar localmente
    #
    # import httpx
    # response = httpx.post(
    #     "https://api.runwayml.com/v1/generate",
    #     headers={"Authorization": f"Bearer {settings.RUNWAY_API_KEY}"},
    #     json={
    #         "prompt": copy.script,
    #         "image": product.images[0],
    #         "aspect_ratio": "9:16",
    #         "duration": 10,
    #     }
    # )
    raise NotImplementedError("Live video generator nao implementado ainda")
