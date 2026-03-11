"""Servico de geracao de links de afiliado.

Em modo mock: retorna links fake formatados.
Em modo live: usa APIs da Shopee/TikTok Shop para gerar links de afiliado reais.
"""

from urllib.parse import quote

from app.config import settings
from app.models.product import Product


def generate_affiliate_link(product: Product) -> str:
    """Gera link de afiliado para um produto."""
    if settings.is_mock:
        return _mock_link(product)
    return _live_link(product)


def _mock_link(product: Product) -> str:
    if product.source == "shopee":
        return f"https://shope.ee/mock_affiliate_{product.id}?ref=dusk"
    elif product.source == "tiktok_shop":
        return f"https://tiktokshop.com/ref/dusk_{product.id}"
    return f"https://dusk.link/{product.id}"


def _live_link(product: Product) -> str:
    if product.source == "shopee":
        return _shopee_affiliate(product)
    elif product.source == "tiktok_shop":
        return _tiktok_affiliate(product)
    return product.source_url or ""


def _shopee_affiliate(product: Product) -> str:
    # TODO: Implementar com Shopee Affiliates API
    # https://affiliate.shopee.com.br/
    # 1. Autenticar com app_id e secret
    # 2. Gerar link de afiliado para o produto
    # 3. Retornar link trackeavel
    raise NotImplementedError("Shopee affiliate nao implementado")


def _tiktok_affiliate(product: Product) -> str:
    # TODO: Implementar com TikTok Shop Affiliate API
    raise NotImplementedError("TikTok affiliate nao implementado")
