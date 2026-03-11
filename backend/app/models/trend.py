from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from sqlalchemy.sql import func

from app.database import Base


class Trend(Base):
    __tablename__ = "trends"

    id = Column(Integer, primary_key=True, index=True)
    keyword = Column(String, nullable=False)
    platform = Column(String, nullable=False)  # "tiktok", "kwai", "shopee"
    category = Column(String, nullable=True)
    volume = Column(Integer, default=0)  # volume de busca/visualizacoes
    growth_rate = Column(Float, default=0.0)  # taxa de crescimento
    related_products = Column(JSON, default=list)  # IDs de produtos relacionados
    discovered_at = Column(DateTime(timezone=True), server_default=func.now())
