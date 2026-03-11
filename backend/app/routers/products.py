from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product
from app.routers.auth import get_current_user

router = APIRouter(prefix="/api/products", tags=["products"])


class ProductResponse(BaseModel):
    id: int
    title: str
    description: str | None
    price: float
    original_price: float | None
    currency: str
    images: list
    source: str
    source_url: str | None
    affiliate_link: str | None
    category: str | None
    rating: float | None
    sales_count: int
    trending_score: float
    status: str

    class Config:
        from_attributes = True


@router.get("/", response_model=list[ProductResponse])
def list_products(
    status: str | None = None,
    source: str | None = None,
    sort_by: str = Query(default="trending_score", regex="^(trending_score|sales_count|price|created_at)$"),
    limit: int = Query(default=20, le=100),
    db: Session = Depends(get_db),
    _current_user=Depends(get_current_user),
):
    query = db.query(Product)
    if status:
        query = query.filter(Product.status == status)
    if source:
        query = query.filter(Product.source == source)
    query = query.order_by(getattr(Product, sort_by).desc())
    return query.limit(limit).all()


@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db), _current_user=Depends(get_current_user)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Produto nao encontrado")
    return product


@router.delete("/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db), _current_user=Depends(get_current_user)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Produto nao encontrado")
    db.delete(product)
    db.commit()
    return {"detail": "Produto removido"}
