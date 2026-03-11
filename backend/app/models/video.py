from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.sql import func

from app.database import Base


class Video(Base):
    __tablename__ = "videos"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    title = Column(String, nullable=False)
    script = Column(Text, nullable=True)  # roteiro gerado pela IA
    hashtags = Column(String, nullable=True)  # hashtags separadas por virgula
    video_url = Column(String, nullable=True)  # URL do video gerado
    video_path = Column(String, nullable=True)  # caminho local do video
    thumbnail_url = Column(String, nullable=True)
    format = Column(String, default="9:16")  # formato vertical para TikTok/Kwai
    duration_seconds = Column(Integer, default=30)
    status = Column(String, default="pending")  # pending, generating, ready, failed
    affiliate_link = Column(String, nullable=True)  # link de afiliado para postar junto
    created_at = Column(DateTime(timezone=True), server_default=func.now())
