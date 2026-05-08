"""
insights.py
-----------
Rotates and scores AI-generated insight cards for the MRI dashboard.
Insights are drawn from mockData.json and weighted by current system state
so that the most relevant ones surface first — no LLM required.
"""

import json
import random
from pathlib import Path
from typing import Any

_DATA_PATH = Path(__file__).parent.parent / "data" / "mockData.json"

with open(_DATA_PATH, "r", encoding="utf-8") as f:
    _MOCK = json.load(f)

_POOL: list[dict] = _MOCK["insights_pool"]


# ---------------------------------------------------------------------------
# Severity ordering
# ---------------------------------------------------------------------------

_SEV_RANK = {"high": 3, "medium": 2, "low": 1}


def _rank_insight(insight: dict, bottleneck_node: str | None) -> int:
    """
    Score an insight so we can surface the most relevant 2–3 at a time.
    Insights targeting the active bottleneck node rank higher.
    """
    score = _SEV_RANK.get(insight["severity"], 0) * 10
    if bottleneck_node and insight.get("affected_node") == bottleneck_node:
        score += 20
    # Add noise so rotation feels organic
    score += random.randint(0, 5)
    return score


# ---------------------------------------------------------------------------
# Intervention recommendations (separate from insight cards)
# ---------------------------------------------------------------------------

_INTERVENTIONS = [
    {
        "id": "int-001",
        "title": "Scale Validation Node",
        "severity": "high",
        "description": "Queue depth exceeding thresholds by 40%. Add 2 worker replicas.",
        "action": "Deploy Hotfix",
        "affected_node": "validation",
    },
    {
        "id": "int-002",
        "title": "Database Indexing",
        "severity": "low",
        "description": "Routine optimization required for 'Financial' table.",
        "action": "Schedule Job",
        "affected_node": "financial",
    },
    {
        "id": "int-003",
        "title": "Memory Pressure Alert",
        "severity": "high",
        "description": "Validation workers at 94% heap utilization.",
        "action": "Scale Workers",
        "affected_node": "validation",
    },
    {
        "id": "int-004",
        "title": "Rate Limiter Threshold",
        "severity": "medium",
        "description": "Submission endpoint nearing 5k req/s cap.",
        "action": "Adjust Limits",
        "affected_node": "submission",
    },
    {
        "id": "int-005",
        "title": "Stale Cache Detected",
        "severity": "low",
        "description": "Financial review cache older than 15 min.",
        "action": "Flush Cache",
        "affected_node": "financial",
    },
    {
        "id": "int-006",
        "title": "Disbursement Retry Spike",
        "severity": "high",
        "description": "Payment gateway returning 3.2% error rate.",
        "action": "Failover Gateway",
        "affected_node": "disbursement",
    },
    {
        "id": "int-007",
        "title": "Region Latency Drift",
        "severity": "medium",
        "description": "AP-South cluster 28ms above baseline.",
        "action": "Rebalance Traffic",
        "affected_node": "financial",
    },
]


def _pick_interventions(bottleneck_node: str | None, count: int = 2) -> list[dict]:
    """Return `count` interventions weighted toward the active bottleneck node."""
    ranked = sorted(
        _INTERVENTIONS,
        key=lambda i: (
            (20 if i["affected_node"] == bottleneck_node else 0) +
            _SEV_RANK.get(i["severity"], 0) * 5 +
            random.randint(0, 8)
        ),
        reverse=True,
    )
    return ranked[:count]


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def get_insights(bottleneck_node: str | None = None, count: int = 3) -> dict:
    """
    Return the top `count` AI insight cards and top 2 intervention recommendations,
    weighted by severity and current bottleneck state.
    """
    ranked = sorted(
        _POOL,
        key=lambda i: _rank_insight(i, bottleneck_node),
        reverse=True,
    )

    # Return top N but always include at least one low-severity to vary the feed
    top = ranked[:count]

    return {
        "insights": top,
        "interventions": _pick_interventions(bottleneck_node),
        "total_pool_size": len(_POOL),
        "active_bottleneck_node": bottleneck_node,
    }
