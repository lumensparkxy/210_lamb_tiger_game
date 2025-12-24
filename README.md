# Aadu Puli Aattam (Lambs and Tigers) 🐯🐐

A digital implementation of the 3-Tiger / 15-Goat / 23-Node variant of the ancient South Indian strategy game.

![Game Preview](docs/assets/game-preview.png)

## 🎮 Quick Start

```bash
# Clone and setup
git clone <repo-url>
cd 210_lamb_tiger_game

# Backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt

# Frontend
cd frontend && npm install && cd ..

# Run both servers
uvicorn backend.main:app --reload &
cd frontend && npm run dev
```

Open http://localhost:5173 to play!

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [How to Play](docs/How-to-Play.md) | Game rules, strategy tips, and visual guide |
| [Game Engine Specification](docs/Aadu%20Puli%20Aattam%20Game%20Engine%20Specification.md) | Deep technical architecture and AI heuristics |

## 🏗️ Architecture

```
┌─────────────────┐     REST/WS      ┌─────────────────┐
│    Frontend     │ ◄──────────────► │    Backend      │
│  React + Vite   │                  │    FastAPI      │
│  TypeScript     │                  │    Python       │
└─────────────────┘                  └─────────────────┘
        │                                    │
        │ SVG Rendering                      │ Game Engine
        │ Firebase Auth                      │ AI (Minimax)
        └────────────────────────────────────┘
```

- **Backend:** Python FastAPI with Zobrist hashing, graph-based move validation
- **Frontend:** React + TypeScript with SVG board rendering
- **Auth:** Firebase Authentication (Google Sign-In)
- **Database:** Firestore for player stats

## ⚙️ Environment Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker (optional)

### Firebase Configuration

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)

2. **Backend:** Add your service account key:
   ```bash
   # Download from Firebase Console > Project Settings > Service Accounts
   cp your-key.json backend/firebase_serviceAccountKey.json
   ```

3. **Frontend:** Create `frontend/.env`:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abc123
   ```

### Installation

```bash
# 1. Create virtual environment
python -m venv .venv
source .venv/bin/activate

# 2. Install backend dependencies
pip install -r backend/requirements.txt

# 3. Install frontend dependencies
cd frontend
npm install
```

## 🚀 Running the Application

### Development Mode (2 servers)

```bash
# Terminal 1: Backend (port 8000)
source .venv/bin/activate
uvicorn backend.main:app --reload

# Terminal 2: Frontend (port 5173)
cd frontend
npm run dev
```

Access at: http://localhost:5173

### Production Mode (Docker)

```bash
# Build and run locally
docker build -t aadu-puli-aattam .
docker run -p 8000:8000 aadu-puli-aattam
```

Access at: http://localhost:8000

### Deploy to Azure

**Important:** On Apple Silicon (M1/M2/M3), you must build for `linux/amd64` since Azure runs AMD64.

```bash
# Option 1: Use npm scripts (recommended)
npm run deploy          # Build, push, and restart Azure

# Or step by step:
npm run docker:build    # Build for linux/amd64
npm run docker:push     # Push to Docker Hub
npm run azure:restart   # Restart Azure App Service

# Option 2: Manual commands
docker build --platform linux/amd64 -t maswadkar/lamb-tiger:latest .
docker push maswadkar/lamb-tiger:latest
az webapp restart --name lamb-tiger-game -g rg-lamb-tiger
```

### VS Code Tasks

Use `Cmd+Shift+P` → `Tasks: Run Task`:
- `Run Backend` - Start FastAPI server
- `Run Frontend` - Start Vite dev server
- `Deploy to Azure` - Build and deploy Docker image

## 🧪 Testing

### Backend Unit Tests

```bash
source .venv/bin/activate
python -m pytest backend/tests/ -v
```

### Frontend E2E Tests (Playwright)

```bash
cd frontend

# Install browsers (first time only)
npx playwright install

# Run tests (requires both servers running)
npx playwright test

# Run with UI
npx playwright test --headed
```

## 📁 Project Structure

```
├── backend/
│   ├── main.py              # FastAPI app, routes, WebSocket
│   ├── game_engine.py       # Core game logic, move validation
│   ├── ai_engine.py         # Minimax AI with alpha-beta pruning
│   ├── database.py          # Firestore integration
│   ├── models.py            # Pydantic models
│   └── tests/               # Pytest unit tests
├── frontend/
│   ├── src/
│   │   ├── components/      # React components (Board, Login, Menu)
│   │   ├── game/            # Game types and constants
│   │   └── firebase.ts      # Firebase config
│   └── tests/e2e/           # Playwright tests
├── docs/                    # Documentation
├── Dockerfile               # Multi-stage build
└── docker-compose.yml       # Local container orchestration
```

## 🎯 Game Rules Summary

| Tigers (3) | Goats (15) |
|------------|------------|
| **Win:** Capture 5 goats | **Win:** Trap all tigers |
| Move to adjacent nodes | Phase 1: Place on empty nodes |
| Jump over goats to capture | Phase 2: Move to adjacent nodes |

See [How to Play](docs/How-to-Play.md) for detailed rules and strategy.

## 🔗 References

- [Wikipedia: Aadu Puli Aattam](https://en.wikipedia.org/wiki/Aadu_Puli_Aattam)
- [Wikipedia: Tiger and Goat Games](https://en.wikipedia.org/wiki/Tiger_and_goat_games)
