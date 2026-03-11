"""Servico de descoberta de produtos trending.

Em modo mock: retorna dados fake de tendencias.
Em modo live: scrapa TikTok, Kwai e Shopee para encontrar produtos viralizando.
"""

import random

from sqlalchemy.orm import Session

from app.config import settings
from app.models.product import Product
from app.models.trend import Trend

MOCK_TRENDING_PRODUCTS = [
    {
        "title": "Fone Bluetooth TWS Pro Max - Som Hi-Fi",
        "description": "Fone sem fio com cancelamento de ruido, bateria 48h, resistente a agua IPX5",
        "price": 49.90,
        "original_price": 129.90,
        "images": ["https://placehold.co/400x400/1a1a2e/e94560?text=Fone+TWS"],
        "source": "shopee",
        "source_url": "https://shopee.com.br/product/example1",
        "category": "Eletronicos",
        "rating": 4.8,
        "sales_count": 15420,
    },
    {
        "title": "Ring Light 26cm com Tripe 2.1m + Suporte Celular",
        "description": "Iluminacao profissional para videos TikTok, 3 modos de luz, controle remoto",
        "price": 67.90,
        "original_price": 149.90,
        "images": ["https://placehold.co/400x400/1a1a2e/e94560?text=Ring+Light"],
        "source": "shopee",
        "source_url": "https://shopee.com.br/product/example2",
        "category": "Acessorios",
        "rating": 4.7,
        "sales_count": 8930,
    },
    {
        "title": "Massageador Facial Eletrico V-Line Lifting",
        "description": "Massageador com microcorrente para lifting facial, recarregavel USB",
        "price": 35.90,
        "original_price": 89.90,
        "images": ["https://placehold.co/400x400/1a1a2e/e94560?text=Massageador"],
        "source": "tiktok_shop",
        "source_url": "https://tiktokshop.com/product/example3",
        "category": "Beleza",
        "rating": 4.6,
        "sales_count": 22100,
    },
    {
        "title": "Mini Projetor Portatil LED 1080P WiFi",
        "description": "Projetor compacto para filmes e series, conecta WiFi e Bluetooth, tela ate 120 polegadas",
        "price": 189.90,
        "original_price": 399.90,
        "images": ["https://placehold.co/400x400/1a1a2e/e94560?text=Projetor"],
        "source": "shopee",
        "source_url": "https://shopee.com.br/product/example4",
        "category": "Eletronicos",
        "rating": 4.5,
        "sales_count": 5670,
    },
    {
        "title": "Escova Alisadora Eletrica 2 em 1 Ions",
        "description": "Escova que alisa e modela, tecnologia de ions negativos, aquecimento rapido",
        "price": 79.90,
        "original_price": 159.90,
        "images": ["https://placehold.co/400x400/1a1a2e/e94560?text=Escova"],
        "source": "tiktok_shop",
        "source_url": "https://tiktokshop.com/product/example5",
        "category": "Beleza",
        "rating": 4.9,
        "sales_count": 31200,
    },
]

MOCK_TRENDS = [
    {"keyword": "#TikTokMadeMeBuyIt", "platform": "tiktok", "category": "Geral", "volume": 2500000, "growth_rate": 15.3},
    {"keyword": "gadgets uteis", "platform": "tiktok", "category": "Eletronicos", "volume": 890000, "growth_rate": 22.1},
    {"keyword": "skincare coreano", "platform": "kwai", "category": "Beleza", "volume": 1200000, "growth_rate": 18.7},
    {"keyword": "organizador casa", "platform": "shopee", "category": "Casa", "volume": 670000, "growth_rate": 12.4},
    {"keyword": "acessorios gamer", "platform": "tiktok", "category": "Games", "volume": 950000, "growth_rate": 25.8},
]


def discover_trending_products(db: Session) -> list[Product]:
    """Descobre produtos trending e salva no banco."""
    if settings.is_mock:
        return _mock_discover(db)
    return _live_discover(db)


def discover_trends(db: Session) -> list[Trend]:
    """Descobre tendencias atuais."""
    if settings.is_mock:
        return _mock_trends(db)
    return _live_trends(db)


def _mock_discover(db: Session) -> list[Product]:
    products = []
    for data in MOCK_TRENDING_PRODUCTS:
        existing = db.query(Product).filter(Product.source_url == data["source_url"]).first()
        if existing:
            existing.trending_score = random.uniform(70, 100)
            products.append(existing)
            continue

        product = Product(
            **data,
            trending_score=random.uniform(70, 100),
            status="discovered",
        )
        db.add(product)
        products.append(product)

    db.commit()
    for p in products:
        db.refresh(p)
    return products


def _mock_trends(db: Session) -> list[Trend]:
    trends = []
    for data in MOCK_TRENDS:
        trend = Trend(**data, related_products=[])
        db.add(trend)
        trends.append(trend)
    db.commit()
    for t in trends:
        db.refresh(t)
    return trends


def _live_discover(db: Session) -> list[Product]:
    # TODO: Implementar scraping real do TikTok/Kwai/Shopee
    # 1. Scrape hashtags trending do TikTok (#TikTokMadeMeBuyIt, etc)
    # 2. Extrair nomes de produtos mencionados nos videos
    # 3. Buscar esses produtos na Shopee/TikTok Shop
    # 4. Calcular trending_score baseado em views + vendas
    raise NotImplementedError("Live discovery nao implementado ainda")


def _live_trends(db: Session) -> list[Trend]:
    raise NotImplementedError("Live trends nao implementado ainda")
