/**
 * api.ts
 * -------
 * Thin typed client for the Scholarship MRI simulation backend.
 * All functions return the raw JSON or null on failure (graceful degradation).
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function fetchJSON<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json() as Promise<T>;
  } catch {
    return null;
  }
}

async function postJSON<T>(path: string, body: unknown): Promise<T | null> {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json() as Promise<T>;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Typed response shapes (mirrors the FastAPI service output)
// ---------------------------------------------------------------------------

export interface NodeMetric {
  id: string;
  label: string;
  icon: string;
  status: "normal" | "warning" | "bottleneck" | "resolved";
  congestion: number;
  metrics: Record<string, number | string>;
  propagates_to: string[];
}

export interface WorkflowResponse {
  nodes: NodeMetric[];
  edges: Array<{ id: string; source: string; target: string; animated: boolean }>;
  simulation: { active: boolean; bottleneck_node: string | null; severity: string };
  system_health: { level: string; avg_congestion: number };
}

export interface FairnessResponse {
  global_score: number;
  score_label: string;
  urgency: string;
  breakdown: { processing_velocity: number; demographic_parity: number; regional_variance: number };
  educational_risk_index: number;
  total_at_risk_students: number;
  delay_impact: {
    avg_delay_hrs: number;
    max_delay_hrs: number;
    students_past_deadline: number;
    deadline_severity: string;
  };
  clusters: Array<{
    id: string; label: string; region: string;
    at_risk_students: number; avg_delay_hrs: number;
    deadline_in_hrs: number; status: string;
  }>;
  regions: Array<{ id: string; label: string; status: string; lat_offset: string; lng_offset: string }>;
}

export interface InsightsResponse {
  insights: Array<{
    id: string; severity: string; icon: string;
    title: string; message: string;
    affected_node: string | null; action: string;
  }>;
  interventions: Array<{
    id: string; title: string; severity: string;
    description: string; action: string; affected_node: string;
  }>;
  total_pool_size: number;
  active_bottleneck_node: string | null;
}

export interface SimulateEventResponse {
  event: {
    triggered: boolean; node_id: string;
    severity: string; description: string; auto_decay_seconds: number;
  };
  workflow: WorkflowResponse;
  fairness: FairnessResponse;
  insights: InsightsResponse;
}

export interface ApplicantResponse {
  application_id: string;
  student_name: string;
  scholarship_name: string;
  current_stage: string;
  time_lapse_total: string;
  stages: Array<{
    id: string;
    label: string;
    status: string;
    time_spent: string;
    is_delayed: boolean;
  }>;
  delay_rating: string;
  rating_color: string;
  bottleneck_detected: boolean;
  ai_recommendation: string;
}

// ---------------------------------------------------------------------------
// API calls
// ---------------------------------------------------------------------------

export const api = {
  workflow: () => fetchJSON<WorkflowResponse>("/workflow"),
  fairness: () => fetchJSON<FairnessResponse>("/fairness"),
  insights: (count = 3) => fetchJSON<InsightsResponse>(`/insights?count=${count}`),
  applicant: (appId: string) => fetchJSON<ApplicantResponse>(`/applicant/${encodeURIComponent(appId)}`),
  simulateEvent: (nodeId: string, severity: "warning" | "bottleneck" = "bottleneck") =>
    postJSON<SimulateEventResponse>("/simulate-event", { node_id: nodeId, severity }),
};
