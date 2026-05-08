"""
main.py — Scholarship MRI Simulation Backend
=============================================
Lightweight FastAPI server providing believable workflow intelligence data
to the Scholarship MRI frontend dashboard.

Endpoints
---------
GET  /              → health check
GET  /workflow      → live workflow graph with node metrics
GET  /fairness      → Time Fairness Intelligence scores
GET  /insights      → rotating AI insight cards + interventions
POST /simulate-event → trigger a bottleneck simulation event
GET  /applicant/{id} → applicant delay data

Run with:
    uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal

from services import workflow as wf_svc
from services import fairness as fa_svc
from services import insights as ins_svc
from services import applicant as app_svc

# ---------------------------------------------------------------------------
# App setup
# ---------------------------------------------------------------------------

app = FastAPI(
    title="Scholarship MRI — Simulation Backend",
    description="Hackathon-grade simulation engine for AI governance observability.",
    version="1.0.0",
)

# Allow the Next.js dev server (port 3000) and any localhost origin
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Request / Response models
# ---------------------------------------------------------------------------

class SimulateEventRequest(BaseModel):
    node_id: Literal["submission", "validation", "financial", "disbursement"]
    severity: Literal["warning", "bottleneck"] = "bottleneck"
    description: str = ""


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/", tags=["health"])
def health() -> dict:
    """Simple health check — confirms the server is alive."""
    return {
        "status": "ok",
        "service": "Scholarship MRI Simulation Backend",
        "version": "1.0.0",
    }


@app.get("/workflow", tags=["workflow"])
def get_workflow() -> dict:
    """
    Return a complete workflow graph snapshot.

    Includes:
    - Node IDs, labels, icons, statuses (normal/warning/bottleneck)
    - Congestion levels (0.0–1.0)
    - Per-node delay and throughput metrics
    - Propagation relationships (edges)
    - Current simulation state
    - Derived system health level
    """
    return wf_svc.get_workflow()


@app.get("/fairness", tags=["fairness"])
def get_fairness() -> dict:
    """
    Return Time Fairness Intelligence metrics.

    Includes:
    - Global TFI score (0–100)
    - Processing velocity, demographic parity, regional variance breakdowns
    - Educational risk index
    - Per-cluster delay vs deadline data
    - Total at-risk student count
    """
    state = wf_svc.get_state()
    return fa_svc.get_fairness(bottleneck_active=state["active"])


@app.get("/insights", tags=["insights"])
def get_insights(count: int = 3) -> dict:
    """
    Return rotating AI insight cards and intervention recommendations.

    Query params:
    - count: number of insight cards to return (default 3, max 8)

    Insights are weighted by severity and current bottleneck node so
    the most actionable items surface at the top of the feed.
    """
    count = max(1, min(count, 8))
    state = wf_svc.get_state()
    bn    = state["bottleneck_node"] if state["active"] else None
    return ins_svc.get_insights(bottleneck_node=bn, count=count)


@app.post("/simulate-event", tags=["simulation"])
def simulate_event(body: SimulateEventRequest) -> dict:
    """
    Trigger a simulated bottleneck event on a specific workflow node.

    Body:
    - node_id:    "submission" | "validation" | "financial" | "disbursement"
    - severity:   "warning" | "bottleneck"  (default: "bottleneck")
    - description: optional human-readable reason for the event

    Effects:
    - Marks the target node as stressed in the shared simulation state
    - GET /workflow will reflect elevated congestion and error rates
    - GET /fairness will reflect degraded scores
    - GET /insights will surface insights relevant to the bottleneck node
    - Auto-decays back to "warning" after 60 seconds
    """
    wf_svc.trigger_event(body.node_id)

    # Return a snapshot immediately so the frontend can react
    updated_workflow = wf_svc.get_workflow()
    updated_fairness = fa_svc.get_fairness(bottleneck_active=True)
    updated_insights = ins_svc.get_insights(bottleneck_node=body.node_id, count=3)

    return {
        "event": {
            "triggered": True,
            "node_id":   body.node_id,
            "severity":  body.severity,
            "description": body.description or f"Simulated {body.severity} event on '{body.node_id}' node.",
            "auto_decay_seconds": 60,
        },
        "workflow":  updated_workflow,
        "fairness":  updated_fairness,
        "insights":  updated_insights,
    }


@app.get("/applicant/{app_id}", tags=["applicant"])
def get_applicant(app_id: str) -> dict:
    """
    Return mocked delay data and delay rating for a specific applicant.
    """
    return app_svc.get_application_status(app_id)
