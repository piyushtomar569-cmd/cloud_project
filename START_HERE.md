# CloudWise — Start Here

## What this project contains

- React + Vite responsive frontend
- Express REST API backend
- Service-model recommendation: IaaS / PaaS / SaaS
- Deployment-model recommendation: Public / Private / Hybrid / Community
- Monthly cost estimate with a clearly labelled illustrative rate card
- Deterministic 24-hour auto-scaling simulation
- `GET /health` endpoint
- Deployment configuration examples for Vercel and Render

## Important: verify the official Problem 2 PDF

The uploaded ZIP is a starter project, not the official three-page Problem 2 statement. It does not contain the faculty's official ABES Cloud rate card or the exact personal-variant formula. The rate card in `backend/server.js` and the seed/default value `73` are provisional. Replace them only after checking the official document. A wrong personal variant may invalidate the hidden-test score.

## Run locally

Install Node.js 18 or later.

### Terminal 1 — backend

```bash
cd backend
npm install
npm start
```

Test: `http://localhost:5000/health`

### Terminal 2 — frontend

```bash
cd frontend
npm install
```

Create `frontend/.env` with:

```env
VITE_API_URL=http://localhost:5000
```

Then run:

```bash
npm run dev
```

Open the URL Vite prints, normally `http://localhost:5173`.

## API endpoints

- `GET /health`
- `GET /api/rate-card`
- `POST /api/advisor`
- `POST /api/cost/estimate`
- `POST /api/autoscale`

## Before submission

1. Replace provisional rate-card values with the exact faculty values.
2. Implement the exact personal-variant formula for the student's last two roll-number digits (73).
3. Test all required and edge-case inputs.
4. Confirm frontend and `/health` are publicly reachable.
5. Push only your own work and commits to your public GitHub repository within the permitted window.
6. Add your own architecture diagram, demo video and README explanations.
7. Be able to explain every function and make a small live change during viva.

Use only approved free tiers. Never enter a payment card, upgrade, or enable pay-as-you-go.
