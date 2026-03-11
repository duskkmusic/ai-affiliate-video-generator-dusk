from sqlalchemy import Column, Integer, String, Float, DateTime, Text, JSON
from sqlalchemy.sql import func

from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    price = Column(Float, nullable=False)
    original_price = Column(Float, nullable=True)
    currency = Column(String, default="BRL")
    images = Column(JSON, default=list)  # lista de URLs de imagens
    source = Column(String, nullable=False)  # "shopee", "tiktok_shop"
    source_url = Column(String, nullable=True)
    affiliate_link = Column(String, nullable=True)
    category = Column(String, nullable=True)
    rating = Column(Float, nullable=True)
    sales_count = Column(Integer, default=0)
    trending_score = Column(Float, default=0.0)  # score de tendencia
    status = Column(String, default="discovered")  # discovered, processing, ready, archived
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
