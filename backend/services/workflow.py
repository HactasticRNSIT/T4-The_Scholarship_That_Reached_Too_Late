"""
workflow.py
-----------
Generates simulated workflow graph data for the MRI dashboard.
Applies random jitter to metrics on every call to simulate live telemetry,
and respects the current simulation state set by /simulate-event.
"""

import random
import time
from typing import Any

# ---------------------------------------------------------------------------
# Simulation state — mutated by the /simulate-event endpoint
# ---------------------------------------------------------------------------
_sim_state: dict[str, Any] = {
    "bottleneck_node": "validation",   # which node is currently stressed
    "severity": "warning",             # normal | warning | bottleneck
    "triggered_at": None,              # epoch time of last simulate-event call
    "active": False,                   # whether a simulation event is live
}


def get_state() -> dict[str, Any]:
    """Return the current simulation state (read-only copy)."""
    return dict(_sim_state)


def trigger_event(node_id: str) -> None:
    """Called by /simulate-event to stress a specific node."""
    _sim_state["bottleneck_node"] = node_id
    _sim_state["severity"] = "bottleneck"
    _sim_state["triggered_at"] = time.time()
    _sim_state["active"] = True


def _maybe_decay() -> None:
    """Automatically decay a bottleneck back to 'warning' after 60 seconds."""
    if _sim_state["active"] and _sim_state["triggered_at"]:
        elapsed = time.time() - _sim_state["triggered_at"]
        if elapsed > 60:
            _sim_state["severity"] = "warning"
            _sim_state["active"] = False


# ---------------------------------------------------------------------------
# Per-node metric generators
# ---------------------------------------------------------------------------

def _jitter(base: float, spread: float, lo: float, hi: float) -> float:
    """Return base ± random spread, clamped to [lo, hi], rounded to 1dp."""
    return round(min(hi, max(lo, base + random.uniform(-spread, spread))), 1)


def _node_status(node_id: str) -> str:
    """Derive node status from simulation state plus random chance."""
    _maybe_decay()
    if node_id == _sim_state["bottleneck_node"] and _sim_state["active"]:
        return _sim_state["severity"]
    # Small chance any node drifts to warning
    roll = random.random()
    if roll < 0.05:
        return "warning"
    return "normal"


def _submission_metrics() -> dict:
    return {
        "rate_per_hour": int(_jitter(1240, 120, 800, 1800)),
        "queue_depth": int(_jitter(340, 40, 150, 600)),
        "avg_processing_ms": int(_jitter(85, 15, 40, 180)),
        "success_rate_pct": round(_jitter(98.2, 0.8, 93.0, 99.9), 1),
    }


def _validation_metrics(is_bottleneck: bool) -> dict:
    latency_base = 85 if is_bottleneck else 42
    queue_base   = 1800 if is_bottleneck else 890
    return {
        "latency_ms": int(_jitter(latency_base, 12 if is_bottleneck else 8, 18, 200)),
        "queue_depth": int(_jitter(queue_base, 80, 400, 2500)),
        "error_rate_pct": round(_jitter(3.8 if is_bottleneck else 1.2, 0.5, 0.1, 10.0), 2),
        "manual_review_pct": round(_jitter(38 if is_bottleneck else 22, 3, 5, 60), 1),
    }


def _financial_metrics() -> dict:
    return {
        "queued": int(_jitter(890, 60, 300, 1600)),
        "avg_review_hrs": round(_jitter(4.2, 0.4, 1.5, 12.0), 1),
        "pending_escalations": int(_jitter(34, 5, 0, 120)),
        "throughput_per_hr": int(_jitter(210, 20, 80, 400)),
    }


def _disbursement_metrics() -> dict:
    statuses = ["Complete", "Processing", "Finalizing", "Syncing", "Queued"]
    return {
        "status": random.choice(statuses),
        "success_rate_pct": round(_jitter(96.8, 1.2, 88.0, 99.9), 1),
        "gateway_error_pct": round(_jitter(3.2, 0.4, 0.1, 8.0), 2),
        "avg_transfer_ms": int(_jitter(320, 30, 100, 900)),
        "completed_today": int(_jitter(4820, 150, 2000, 8000)),
    }


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def get_workflow() -> dict:
    """
    Return a complete workflow graph snapshot with live-simulated metrics.
    """
    _maybe_decay()
    bn = _sim_state["bottleneck_node"]
    active = _sim_state["active"]

    is_val_hot = (bn == "validation" and active)
    is_fin_hot = (bn == "financial" and active)
    is_dis_hot = (bn == "disbursement" and active)

    nodes = [
        {
            "id": "submission",
            "label": "Submission",
            "icon": "upload_file",
            "status": _node_status("submission"),
            "congestion": round(_jitter(0.28, 0.05, 0.05, 1.0), 2),
            "metrics": _submission_metrics(),
            "propagates_to": ["validation"],
        },
        {
            "id": "validation",
            "label": "Validation",
            "icon": "rule",
            "status": _node_status("validation"),
            "congestion": round(_jitter(0.72 if is_val_hot else 0.45, 0.06, 0.05, 1.0), 2),
            "metrics": _validation_metrics(is_val_hot),
            "propagates_to": ["financial"],
        },
        {
            "id": "financial",
            "label": "Financial",
            "icon": "account_balance",
            "status": _node_status("financial"),
            "congestion": round(_jitter(0.65 if is_fin_hot else 0.38, 0.05, 0.05, 1.0), 2),
            "metrics": _financial_metrics(),
            "propagates_to": ["disbursement"],
        },
        {
            "id": "disbursement",
            "label": "Disbursement",
            "icon": "payments",
            "status": _node_status("disbursement"),
            "congestion": round(_jitter(0.55 if is_dis_hot else 0.25, 0.04, 0.05, 1.0), 2),
            "metrics": _disbursement_metrics(),
            "propagates_to": [],
        },
    ]

    edges = [
        {"id": "e-sub-val", "source": "submission",  "target": "validation",   "animated": is_val_hot},
        {"id": "e-val-fin", "source": "validation",   "target": "financial",    "animated": is_fin_hot},
        {"id": "e-fin-dis", "source": "financial",    "target": "disbursement", "animated": is_dis_hot},
    ]

    return {
        "nodes": nodes,
        "edges": edges,
        "simulation": {
            "active": active,
            "bottleneck_node": bn if active else None,
            "severity": _sim_state["severity"],
        },
        "system_health": _derive_system_health(nodes),
    }


def _derive_system_health(nodes: list) -> dict:
    statuses = [n["status"] for n in nodes]
    if "bottleneck" in statuses:
        level = "critical"
    elif statuses.count("warning") >= 2:
        level = "degraded"
    elif "warning" in statuses:
        level = "warning"
    else:
        level = "healthy"
    avg_congestion = round(sum(n["congestion"] for n in nodes) / len(nodes), 2)
    return {"level": level, "avg_congestion": avg_congestion}
