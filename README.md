# CloudWise — ABES Cloud Advisor

A full-stack academic project for Problem 2: service-model and cost advisor.

## Features
- IaaS / PaaS / SaaS recommendation from workload answers.
- Public / Private / Hybrid / Community deployment recommendation.
- Monthly cost calculator for compute, storage, bandwidth and managed database.
- Reproducible 24-hour auto-scaling simulation with utilization chart.
- Express REST API with a live `/health` endpoint.
- Responsive React dashboard.

## Technology
React + Vite, Node.js + Express, REST/JSON, Vercel (frontend), Render (backend).

## Important personal-variant and rate-card note
The uploaded ZIP did not include the official three-page Problem 2 PDF, the exact personal-variant formula, or the ABES Cloud rate-card table. The student supplied the last two digits **73**. This starter uses 73 only as a provisional simulation seed and initial storage value, and uses an illustrative rate card in `backend/server.js`. These are not official faculty values. Before final submission, replace them with the exact values/formula from the official Problem 2 document. A wrong personal variant can cause the hidden-test section to receive zero.

## Run locally
Requirements: Node.js 18+.

Terminal 1:
```bash
cd backend
npm install
npm start
```
API: `http://localhost:5000`
Health: `http://localhost:5000/health`

Terminal 2:
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```
Then:
```bash
npm run dev
```
Open the local URL printed by Vite.

## Deploy for free
### Backend on Render
1. Push this repository to GitHub.
2. In Render, create a new **Web Service** from the repository.
3. Set Root Directory to `backend`.
4. Build command: `npm install`.
5. Start command: `npm start`.
6. Add no paid add-ons; do not add a card or select a paid instance.
7. After deploy, verify `https://YOUR-RENDER-SERVICE.onrender.com/health`.

### Frontend on Vercel
1. Import the same GitHub repository into Vercel.
2. Set Root Directory to `frontend`.
3. Framework preset: Vite.
4. Add environment variable `VITE_API_URL` with the Render backend base URL (no trailing slash).
5. Deploy on the free plan.
6. Open the deployed site and test all three tools.

Free hosting services may sleep, impose quotas, or change their limits. Verify current free-tier availability before deploying. Never enter a credit/debit card, upgrade, or enable pay-as-you-go. If a platform asks for a card, stop and use another approved free option.

## REST API
- `GET /health`
- `GET /api/rate-card`
- `POST /api/advisor`
- `POST /api/cost/estimate`
- `POST /api/autoscale`

Example cost request:
```json
{
  "vmSize": "small",
  "vmCount": 2,
  "hours": 730,
  "storageGB": 73,
  "bandwidthGB": 100,
  "database": "basic"
}
```

## Architecture
Browser (React/Vite on Vercel) → HTTPS JSON REST requests → Express API (Render) → in-memory simulation and rate-card calculation. No database is required for the stated advisor/simulator features; no persistent user data is collected.

## Suggested validation
- Load the dashboard on desktop and mobile.
- Run advisor for low/high control and low/high data sensitivity.
- Cost calculator: 1 small VM × 730 hours, 20 GB storage, 10 GB bandwidth, basic DB.
- Validate invalid negative values and invalid selections.
- Run auto-scaling with base instances 2 and threshold 65; confirm 24 hourly points.
- Verify `/health` returns HTTP 200 and JSON status `ok`.

## 2–3 minute demo outline
1. (20 sec) Introduce CloudWise and the cloud problem it solves.
2. (35 sec) Run model advisor and explain service + deployment recommendation.
3. (35 sec) Change VM/storage/bandwidth inputs and explain cost breakdown.
4. (35 sec) Run 24-hour simulation; explain elasticity and peak instances.
5. (15 sec) Show architecture and `/health` endpoint.

## Viva preparation
- IaaS provides virtualized compute, storage and networking; PaaS provides a managed application platform; SaaS provides ready-to-use software.
- Public cloud shares provider infrastructure; private cloud is dedicated to one organization; hybrid combines private and public; community is shared by organizations with common needs.
- Measured service means usage is monitored and billed; elasticity means resources can scale with demand.
- The auto-scaling chart is a simulation, not a real cloud resource controller.
- The backend validates inputs and returns JSON; the frontend renders responses and visualizes results.
