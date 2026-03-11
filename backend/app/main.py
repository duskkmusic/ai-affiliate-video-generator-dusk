import logging

from apscheduler.schedulers.background import BackgroundScheduler
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers import auth, pipeline, products, trends, videos
from app.scheduler.jobs import scheduled_pipeline_job

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Criar tabelas
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Dusk - SaaS de Anuncios Automaticos",
    description="Descobre produtos trending, gera videos de anuncio com IA e links de afiliado",
    version="1.0.0",
)

# CORS para o frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth.router)
app.include_router(products.router)
app.include_router(videos.router)
app.include_router(trends.router)
app.include_router(pipeline.router)

# Scheduler - roda pipeline a cada 6 horas
scheduler = BackgroundScheduler()
scheduler.add_job(scheduled_pipeline_job, "interval", hours=6, id="pipeline_job")


@app.on_event("startup")
def startup():
    scheduler.start()
    logger.info("Dusk API iniciada! Scheduler ativo (pipeline a cada 6h)")


@app.on_event("shutdown")
def shutdown():
    scheduler.shutdown()


@app.get("/")
def root():
    return {
        "name": "Dusk API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs",
    }


@app.get("/api/health")
def health():
    return {"status": "ok"}
