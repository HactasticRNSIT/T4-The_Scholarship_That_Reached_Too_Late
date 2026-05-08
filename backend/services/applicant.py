"""
applicant.py
------------
Simulates student-specific application tracking data.
Returns the status of a specific application, including which node it is in
and how long it has been there.
"""

import random
import time
from datetime import datetime, timedelta
import hashlib

def get_application_status(app_id: str = "APP-12345") -> dict:
    """
    Returns a mock application status for a student based on app_id.
    """
    # Use hash of app_id to make it deterministic
    hash_val = int(hashlib.md5(app_id.encode()).hexdigest(), 16)
    
    stages = [
        {"id": "submission", "label": "Submission", "status": "completed", "time_spent": "2h", "is_delayed": False},
        {"id": "validation", "label": "Validation", "status": "completed", "time_spent": "14h", "is_delayed": False},
        {"id": "financial", "label": "Financial Review", "status": "active", "time_spent": "3d 4h", "is_delayed": True},
        {"id": "disbursement", "label": "Disbursement", "status": "pending", "time_spent": "-", "is_delayed": False},
    ]
    
    # Pick a random stuck stage based on hash
    current_stage_index = (hash_val % 3) + 1 # 1, 2, or 3
    
    for i in range(len(stages)):
        if i < current_stage_index:
            stages[i]["status"] = "completed"
            stages[i]["is_delayed"] = False
        elif i == current_stage_index:
            stages[i]["status"] = "active"
            stages[i]["is_delayed"] = True
            stages[i]["time_spent"] = f"{(hash_val % 7) + 2}d {(hash_val % 24)}h"
        else:
            stages[i]["status"] = "pending"
            stages[i]["is_delayed"] = False
            stages[i]["time_spent"] = "-"

    delay_hours = ((hash_val % 7) + 2) * 24 + (hash_val % 24)
    
    if delay_hours > 120:
        delay_rating = "Critical"
        rating_color = "red"
    elif delay_hours > 72:
        delay_rating = "High"
        rating_color = "orange"
    else:
        delay_rating = "Moderate"
        rating_color = "yellow"

    return {
        "application_id": app_id,
        "student_name": f"Applicant ({app_id.split('@')[0]})",
        "scholarship_name": "Global Excellence Initiative 2024",
        "current_stage": stages[current_stage_index]["label"],
        "time_lapse_total": f"{delay_hours // 24}d {delay_hours % 24}h",
        "stages": stages,
        "delay_rating": delay_rating,
        "rating_color": rating_color,
        "bottleneck_detected": True,
        "ai_recommendation": f"High volume in {stages[current_stage_index]['label']} stage. Requires manual intervention or load balancing."
    }
