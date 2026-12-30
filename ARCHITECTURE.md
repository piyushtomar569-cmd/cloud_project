# CloudWise architecture

```text
Student / Evaluator browser
        |
        | HTTPS
        v
React + Vite frontend (Vercel Free)
        |
        | JSON REST API
        v
Node.js + Express backend (Render Free)
        |
        +-- Advisor rules (IaaS/PaaS/SaaS)
        +-- Deployment recommendation rules
        +-- ABES Cloud fictional rate-card calculator
        +-- 24-hour auto-scaling simulator
        +-- GET /health
```

No database is needed by this version because it does not collect or persist personal user data. The rate card and simulation are deterministic application logic.
