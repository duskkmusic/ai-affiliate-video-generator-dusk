# Dusk — AI-Powered Ad Generator for Affiliate Marketing

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Runway_ML-AI_Video-FF6B6B?style=for-the-badge" />
  <img src="https://img.shields.io/badge/OpenAI-GPT--4-412991?style=for-the-badge&logo=openai&logoColor=white" />
</p>

**Dusk** is a SaaS platform that automatically discovers trending products on social media (TikTok, Kwai, Shopee), generates ad videos using AI, and produces ready-to-post affiliate links. Just download and post.

## Preview

### Login
> Glassmorphism design with animated gradient background

### Dashboard
> Real-time stats, pipeline control, trending products and ready-to-post videos

### Trending Feed
> Live trending keywords with growth rates and filterable product grid

## How It Works

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Discovery   │────▶│   Analysis   │────▶│  Generation  │────▶│   Delivery   │
│              │     │              │     │              │     │              │
│ Scrape       │     │ Rank by      │     │ OpenAI       │     │ Video ready  │
│ TikTok/Kwai  │     │ trending     │     │ generates    │     │ + affiliate  │
│ Shopee       │     │ score        │     │ script +     │     │ link on      │
│ trending     │     │              │     │ Runway ML    │     │ dashboard    │
│              │     │              │     │ generates    │     │              │
│              │     │              │     │ 9:16 video   │     │              │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
```

**The pipeline runs automatically every 6 hours** — or can be triggered manually from the dashboard.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Python 3.12, FastAPI, SQLAlchemy, SQLite |
| **Frontend** | React 19, Vite, TailwindCSS 4 |
| **AI - Script** | OpenAI GPT-4 (ad copywriting) |
| **AI - Video** | Runway ML (9:16 vertical video generation) |
| **Scraping** | httpx, BeautifulSoup |
| **Scheduler** | APScheduler (automated pipeline) |
| **Auth** | JWT + bcrypt |

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── main.py                # FastAPI app + scheduler
│   │   ├── config.py              # Environment settings
│   │   ├── database.py            # SQLAlchemy setup
│   │   ├── models/
│   │   │   ├── product.py         # Product model
│   │   │   ├── video.py           # Generated video model
│   │   │   ├── trend.py           # Trending data model
│   │   │   └── user.py            # User model
│   │   ├── routers/
│   │   │   ├── auth.py            # JWT authentication
│   │   │   ├── products.py        # Product CRUD
│   │   │   ├── videos.py          # Video management
│   │   │   ├── trends.py          # Trending data
│   │   │   └── pipeline.py        # Pipeline trigger
│   │   ├── services/
│   │   │   ├── trend_discovery.py # Trending product discovery
│   │   │   ├── copywriter.py      # AI script generation
│   │   │   ├── video_generator.py # AI video generation
│   │   │   ├── affiliate.py       # Affiliate link generation
│   │   │   └── pipeline.py        # Pipeline orchestrator
│   │   └── scheduler/
│   │       └── jobs.py            # Automated periodic jobs
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/                 # Dashboard, Trending, Videos, Login
│   │   ├── components/            # Navbar, ProductCard, VideoCard, PipelineStatus
│   │   └── services/api.js        # Axios API client
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/dusk.git
cd dusk
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env      # Edit with your API keys
uvicorn app.main:app --reload
```

The API will be running at `http://localhost:8000` with docs at `/docs`.

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app will be running at `http://localhost:5173`.

### 4. First use

1. Open `http://localhost:5173`
2. Create an account
3. Click **"Rodar Agora"** on the dashboard to run the pipeline
4. Browse trending products, download videos, copy affiliate links

## Environment Variables

| Variable | Description |
|----------|-------------|
| `SERVICE_MODE` | `mock` (demo data) or `live` (real APIs) |
| `OPENAI_API_KEY` | OpenAI API key for ad script generation |
| `RUNWAY_API_KEY` | Runway ML API key for video generation |
| `SHOPEE_APP_ID` | Shopee Affiliates app ID |
| `SHOPEE_SECRET` | Shopee Affiliates secret key |
| `TIKTOK_APP_KEY` | TikTok Shop Affiliate app key |
| `TIKTOK_APP_SECRET` | TikTok Shop Affiliate app secret |
| `SECRET_KEY` | JWT signing secret |

> The app runs in **mock mode** by default with demo data — no API keys needed to test.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login (returns JWT) |
| GET | `/api/products/` | List discovered products |
| GET | `/api/videos/` | List generated videos |
| GET | `/api/videos/ready` | Videos ready to post |
| GET | `/api/videos/{id}/download` | Download video file |
| GET | `/api/trends/` | Current trending keywords |
| POST | `/api/pipeline/run` | Trigger full pipeline |
| POST | `/api/pipeline/product/{id}` | Generate ad for specific product |

## Key Features

- **Automated Discovery** — Finds trending products from TikTok, Kwai, and Shopee
- **AI Script Generation** — OpenAI GPT creates optimized ad scripts for short-form video
- **AI Video Generation** — Runway ML generates 9:16 vertical videos for TikTok/Kwai
- **Affiliate Links** — Auto-generates trackable affiliate links (Shopee, TikTok Shop)
- **Scheduled Pipeline** — Runs automatically every 6 hours
- **Modern Dashboard** — Glassmorphism UI with real-time pipeline status
- **JWT Auth** — Secure authentication with bcrypt password hashing
- **Mock Mode** — Full demo experience without API keys

## Architecture Highlights

- **Service Layer Pattern** — Each external integration (OpenAI, Runway, Shopee) is isolated in its own service with mock/live toggle
- **Pipeline Orchestrator** — Single entry point that chains discovery → scraping → copywriting → video generation → delivery
- **Background Scheduler** — APScheduler runs the pipeline periodically without user intervention
- **Proxy Config** — Vite proxies `/api` calls to FastAPI, enabling seamless full-stack development

## License

MIT
