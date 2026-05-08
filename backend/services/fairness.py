"""
fairness.py
-----------
Generates Time Fairness Intelligence metrics for the MRI dashboard.
Scores are derived from workflow congestion levels and deadline proximity
using simple weighted formulas — no ML, all believable simulation.
"""

import random
from datetime import datetime, timedelta


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _jitter(base: float, spread: float, lo: float, hi: float) -> float:
    return round(min(hi, max(lo, base + random.uniform(-spread, spread))), 2)


def _score_label(score: float) -> str:
    if score >= 85:
        return "Optimal"
    if score >= 70:
        return "Acceptable"
    if score >= 55:
        return "Degraded"
    return "Critical"


def _urgency(score: float) -> str:
    if score >= 85:
        return "low"
    if score >= 70:
        return "medium"
    return "high"


# ---------------------------------------------------------------------------
# Simulated cluster data
# ---------------------------------------------------------------------------

_CLUSTERS = [
    {
        "id": "ap-south",
        "label": "AP-South",
        "region": "India / South Asia",
        "at_risk_students": 1240,
        "avg_delay_hrs": 58,
        "deadline_in_hrs": 72,
        "status": "warning",
    },
    {
        "id": "eu-central",
        "label": "EU-Central",
        "region": "Europe",
        "at_risk_students": 870,
        "avg_delay_hrs": 42,
        "deadline_in_hrs": 48,
        "status": "degraded",
    },
    {
        "id": "na-east",
        "label": "NA-East",
        "region": "North America",
        "at_risk_students": 310,
        "avg_delay_hrs": 18,
        "deadline_in_hrs": 120,
        "status": "optimal",
    },
    {
        "id": "sa-east",
        "label": "SA-East",
        "region": "South America",
        "at_risk_students": 540,
        "avg_delay_hrs": 30,
        "deadline_in_hrs": 96,
        "status": "optimal",
    },
]


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def get_fairness(bottleneck_active: bool = False) -> dict:
    """
    Return a complete Time Fairness Intelligence snapshot.
    When a bottleneck is active on the frontend, scores are nudged downward.
    """
    penalty = -6.0 if bottleneck_active else 0.0

    global_score      = _jitter(84.2 + penalty, 1.5, 55.0, 99.0)
    proc_velocity     = _jitter(92.0 + penalty * 0.8, 2.0, 55.0, 99.0)
    demographic_parity= _jitter(78.0 + penalty * 0.5, 2.0, 50.0, 99.0)
    regional_variance = _jitter(88.0 + penalty * 0.6, 2.0, 55.0, 99.0)

    # Jitter individual cluster metrics
    clusters = []
    for c in _CLUSTERS:
        clusters.append({
            **c,
            "at_risk_students": int(_jitter(c["at_risk_students"], c["at_risk_students"] * 0.05, 0, 5000)),
            "avg_delay_hrs":    round(_jitter(c["avg_delay_hrs"], 4, 0, 200), 1),
            "deadline_in_hrs":  c["deadline_in_hrs"],   # deadlines are fixed
        })

    total_at_risk = sum(c["at_risk_students"] for c in clusters)

    # Educational risk index: how close are delays to deadlines on average
    deadline_ratio = sum(
        c["avg_delay_hrs"] / max(c["deadline_in_hrs"], 1) for c in clusters
    ) / len(clusters)
    educational_risk = round(min(1.0, deadline_ratio) * 100, 1)

    return {
        "global_score": round(global_score, 1),
        "score_label":  _score_label(global_score),
        "urgency":      _urgency(global_score),
        "breakdown": {
            "processing_velocity":  round(proc_velocity, 1),
            "demographic_parity":   round(demographic_parity, 1),
            "regional_variance":    round(regional_variance, 1),
        },
        "educational_risk_index": educational_risk,
        "total_at_risk_students": total_at_risk,
        "delay_impact": {
            "avg_delay_hrs":         round(_jitter(38, 4, 5, 200), 1),
            "max_delay_hrs":         round(_jitter(112, 10, 10, 500), 1),
            "students_past_deadline":int(_jitter(340, 30, 0, 2000)),
            "deadline_severity":     "high" if educational_risk > 60 else "medium" if educational_risk > 35 else "low",
        },
        "clusters": clusters,
        "regions": [
            {"id": "na-east",    "status": "optimal",  "label": "NA-East",    "lat_offset": "33%", "lng_offset": "25%"},
            {"id": "eu-central", "status": "degraded", "label": "EU-Central", "lat_offset": "50%", "lng_offset": "67%"},
            {"id": "ap-south",   "status": "warning",  "label": "AP-South",   "lat_offset": "55%", "lng_offset": "75%"},
            {"id": "sa-east",    "status": "optimal",  "label": "SA-East",    "lat_offset": "65%", "lng_offset": "35%"},
        ],
    }
