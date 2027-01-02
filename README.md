# Doctor-AI: symptom-to-condition search prototype

![The Doctor AI home page with a sample case](docs/site.jpg)

A research prototype that takes patient symptoms and suggests possible conditions using vector similarity search.

> **Not medical advice.** This is a prototype. It has not been clinically validated or assessed for any regulation, and must not be used to diagnose or treat anyone. In an emergency, contact local emergency services.

## Status

- The previously published hosted demo is offline.
- The backend needs `SECRET_KEY`, `DATABASE_URL` and `OPENAI_API_KEY` (or OpenRouter) to start.
- Registration is open to anyone, and accounts can use the configured LLM key. Restrict it before hosting this publicly.
- The diagnosis form in the web UI does not send a login token, while `/api/v1/analyze` requires one, so analysis from the UI is rejected. Use `/docs` with a token.
- The dashboard shows sample data from `demo_data/`, not real results, and needs no login.
- `api/requirements.txt` (used for Vercel) has no `torch`/`transformers`, which the backend imports.

## Features

- Suggests possible conditions from symptoms, ranked by a similarity-based confidence score
- Highlights red-flag symptoms
- Uses PubMedBERT for semantic symptom matching
- Demo dashboard with sample data

## Tech Stack

- **Backend**: Python 3.9+, FastAPI, Qdrant vector database
- **Frontend**: React 18, Vite
- **Database**: SQLAlchemy (PostgreSQL) for users and case history
- **ML/NLP**: BioBERT, PubMedBERT
- **Deployment**: Docker

## Quick Start

### Prerequisites
- Python 3.9+
- Docker & Docker Compose
- 8GB+ RAM

### Installation

```bash
# Clone repository
git clone https://github.com/Abrar5510/Doctor-Ai.git
cd Doctor-Ai

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Start Docker services
docker compose up -d

# The setup commands below are untested. DATABASE_URL and SECRET_KEY must be set.
# Initialize database
python scripts/seed_data.py

# Start backend
python -m src.main
# API runs at http://localhost:8000

# In a new terminal, start frontend
cd frontend
npm install
npm run dev
# Frontend runs at http://localhost:3000
```

### Access Points

- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

## Testing

```bash
# Test the API
python scripts/test_api.py
```

## Configuration

Create `.env` file (see `.env.example`):

```bash
QDRANT_HOST=localhost
QDRANT_PORT=6333
EMBEDDING_MODEL=microsoft/BiomedNLP-PubMedBERT-base-uncased-abstract-fulltext
```

## Deployment

See **[DEPLOYMENT.md](docs/DEPLOYMENT.md)** for detailed deployment instructions including:
- Docker deployment
- Cloud deployment (Vercel, Railway, etc.)
- Environment configuration

Quick Docker deployment:
```bash
docker compose up -d
```

## Architecture

See **[ARCHITECTURE.md](docs/ARCHITECTURE.md)** for system architecture details.

## Additional Documentation

- **Setup Guide**: [SETUP.md](docs/SETUP.md) - Troubleshooting and common issues
- **Deployment Guide**: [DEPLOYMENT.md](docs/DEPLOYMENT.md) - Deployment options
- **Architecture**: [ARCHITECTURE.md](docs/ARCHITECTURE.md) - System architecture

## License

MIT License - see [LICENSE](./LICENSE) file

---

**GitHub**: https://github.com/Abrar5510/Doctor-Ai
