# Scholarship MRI — Backend

Lightweight FastAPI simulation backend for the Scholarship MRI AI governance platform.

## Quick Start

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

## API Endpoints

| Method | Path               | Description                                        |
|--------|--------------------|----------------------------------------------------|
| GET    | `/`                | Health check                                       |
| GET    | `/workflow`        | Live workflow graph (nodes, edges, metrics)        |
| GET    | `/fairness`        | Time Fairness Intelligence scores                  |
| GET    | `/insights`        | Rotating AI insight cards + interventions          |
| POST   | `/simulate-event`  | Trigger a bottleneck event on a specific node      |

## Interactive Docs

Once running, open: **http://localhost:8000/docs**

## Simulate Event — Example Body

```json
{
  "node_id": "validation",
  "severity": "bottleneck",
  "description": "Demo bottleneck for presentation"
}
```

`node_id` must be one of: `submission`, `validation`, `financial`, `disbursement`

Auto-decays back to normal after **60 seconds**.

## File Structure

```
backend/
├── main.py              ← FastAPI app + route definitions
├── requirements.txt
├── data/
│   └── mockData.json    ← Seed data: nodes, insight pool, regions
└── services/
    ├── workflow.py      ← Node metric simulation + event state
    ├── fairness.py      ← TFI score + cluster delay calculation
    └── insights.py      ← Insight ranking + intervention selection
```
