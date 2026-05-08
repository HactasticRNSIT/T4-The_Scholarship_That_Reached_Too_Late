"use client";
/**
 * useSimulatedData.ts
 * --------------------
 * Polls the FastAPI backend every few seconds for live data.
 * Falls back to local jitter when the backend is unreachable
 * so the UI never breaks during a demo.
 */

import { useState, useEffect, useCallback } from "react";
import { api, WorkflowResponse, FairnessResponse, InsightsResponse } from "./api";

// ─── helpers ────────────────────────────────────────────────────────────────

function jitter(base: number, range: number, min: number, max: number) {
  const d = (Math.random() - 0.5) * 2 * range;
  return Math.round(Math.min(max, Math.max(min, base + d)) * 10) / 10;
}

// ─── Types exposed to components ────────────────────────────────────────────

export interface NodeMetrics {
  submissionRate: number;
  validationLatency: number;
  financialQueued: number;
  disbursementStatus: string;
  bottleneckActive: boolean;
  bottleneckNode: string | null;
  systemHealth: string;
}

export interface Intervention {
  id: string;
  title: string;
  titleColor: string;
  severity: "High" | "Medium" | "Low";
  description: string;
  action: string;
}

export interface TFIScores {
  global: number;
  processingVelocity: number;
  demographicParity: number;
  regionalVariance: number;
  scoreLabel: string;
  urgency: string;
}

// ─── Local fallbacks ─────────────────────────────────────────────────────────

const statusPool = ["Complete", "Processing", "Finalizing", "Syncing"];

function localWorkflowFallback(prev: NodeMetrics): NodeMetrics {
  return {
    submissionRate: Math.round(jitter(prev.submissionRate, 60, 900, 1600)),
    validationLatency: Math.round(jitter(prev.validationLatency, 8, 18, 95)),
    financialQueued: Math.round(jitter(prev.financialQueued, 40, 500, 1200)),
    disbursementStatus: statusPool[Math.floor(Math.random() * statusPool.length)],
    bottleneckActive: false,
    bottleneckNode: null,
    systemHealth: "healthy",
  };
}

const interventionFallback: Intervention[] = [
  { id: "a", title: "Scale Validation Node", titleColor: "text-primary-fixed", severity: "High", description: "Queue depth exceeding thresholds by 40%.", action: "Deploy Hotfix" },
  { id: "b", title: "Database Indexing", titleColor: "text-on-surface", severity: "Low", description: "Routine optimization required for 'Financial' table.", action: "Schedule Job" },
];

const heatLevels = [
  "bg-surface-container-high", "bg-surface-container-highest",
  "bg-outline-variant/40", "bg-outline-variant/60",
  "bg-primary-fixed-dim/40", "bg-primary-fixed-dim/60",
  "bg-primary-fixed/80", "bg-primary-fixed-dim/50", "bg-outline-variant/50",
];

const initialHeat = [
  "bg-surface-container-high", "bg-surface-container-highest",
  "bg-surface-container-highest", "bg-outline-variant/40",
  "bg-outline-variant/60", "bg-primary-fixed-dim/40",
  "bg-primary-fixed-dim/60", "bg-primary-fixed/80",
  "bg-primary-fixed-dim/50", "bg-outline-variant/50",
  "bg-surface-container-highest", "bg-surface-container-high",
];

function localTFIFallback(prev: TFIScores): TFIScores {
  return {
    global: jitter(prev.global, 1.5, 75, 98),
    processingVelocity: Math.round(jitter(prev.processingVelocity, 3, 70, 99)),
    demographicParity: Math.round(jitter(prev.demographicParity, 2, 65, 95)),
    regionalVariance: Math.round(jitter(prev.regionalVariance, 2, 72, 98)),
    scoreLabel: prev.scoreLabel,
    urgency: prev.urgency,
  };
}

// ─── Map backend response → NodeMetrics ──────────────────────────────────────

function mapWorkflow(data: WorkflowResponse): NodeMetrics {
  const sub = data.nodes.find((n) => n.id === "submission");
  const val = data.nodes.find((n) => n.id === "validation");
  const fin = data.nodes.find((n) => n.id === "financial");
  const dis = data.nodes.find((n) => n.id === "disbursement");

  return {
    submissionRate: (sub?.metrics?.rate_per_hour as number) ?? 1240,
    validationLatency: (val?.metrics?.latency_ms as number) ?? 42,
    financialQueued: (fin?.metrics?.queued as number) ?? 890,
    disbursementStatus: (dis?.metrics?.status as string) ?? "Complete",
    bottleneckActive: data.simulation.active,
    bottleneckNode: data.simulation.bottleneck_node,
    systemHealth: data.system_health.level,
  };
}

// ─── Map backend interventions → Intervention[] ──────────────────────────────

const sevColorMap: Record<string, string> = {
  high: "text-error",
  medium: "text-primary-fixed-dim",
  low: "text-on-surface",
};
const sevLabelMap: Record<string, "High" | "Medium" | "Low"> = {
  high: "High", medium: "Medium", low: "Low",
};

function mapInterventions(data: InsightsResponse): Intervention[] {
  return data.interventions.map((i) => ({
    id: i.id,
    title: i.title,
    titleColor: sevColorMap[i.severity] ?? "text-on-surface",
    severity: sevLabelMap[i.severity] ?? "Low",
    description: i.description,
    action: i.action,
  }));
}

// ─── Map backend fairness → TFIScores ────────────────────────────────────────

function mapFairness(data: FairnessResponse): TFIScores {
  return {
    global: data.global_score,
    processingVelocity: data.breakdown.processing_velocity,
    demographicParity: data.breakdown.demographic_parity,
    regionalVariance: data.breakdown.regional_variance,
    scoreLabel: data.score_label,
    urgency: data.urgency,
  };
}

// ═══════════════════════════════════════════════════════════════════════════
// Public hooks
// ═══════════════════════════════════════════════════════════════════════════

/** Polls /workflow every `intervalMs` ms. Falls back to local jitter. */
export function useWorkflowMetrics(intervalMs = 3000) {
  const [metrics, setMetrics] = useState<NodeMetrics>({
    submissionRate: 1240, validationLatency: 42,
    financialQueued: 890, disbursementStatus: "Complete",
    bottleneckActive: false, bottleneckNode: null, systemHealth: "healthy",
  });

  useEffect(() => {
    let cancelled = false;
    async function poll() {
      const data = await api.workflow();
      if (!cancelled) {
        setMetrics((prev) => data ? mapWorkflow(data) : localWorkflowFallback(prev));
      }
    }
    poll();
    const id = setInterval(poll, intervalMs);
    return () => { cancelled = true; clearInterval(id); };
  }, [intervalMs]);

  return metrics;
}

/** Polls /insights every `intervalMs` ms for rotating intervention cards. */
export function useInterventions(intervalMs = 5000) {
  const [alerts, setAlerts] = useState<Intervention[]>(interventionFallback);

  useEffect(() => {
    let cancelled = false;
    async function poll() {
      const data = await api.insights(3);
      if (!cancelled && data) setAlerts(mapInterventions(data));
    }
    poll();
    const id = setInterval(poll, intervalMs);
    return () => { cancelled = true; clearInterval(id); };
  }, [intervalMs]);

  return alerts;
}

/** Updates random heatmap cells every `intervalMs` ms (pure frontend). */
export function useHeatmap(intervalMs = 4000) {
  const [cells, setCells] = useState(initialHeat);
  useEffect(() => {
    const id = setInterval(() => {
      setCells((prev) => {
        const next = [...prev];
        const count = 2 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
          next[Math.floor(Math.random() * 12)] =
            heatLevels[Math.floor(Math.random() * heatLevels.length)];
        }
        return next;
      });
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return cells;
}

/** Polls /fairness every `intervalMs` ms. Falls back to local jitter. */
export function useTFIScores(intervalMs = 4000) {
  const [scores, setScores] = useState<TFIScores>({
    global: 84.2, processingVelocity: 92,
    demographicParity: 78, regionalVariance: 88,
    scoreLabel: "Optimal", urgency: "low",
  });

  useEffect(() => {
    let cancelled = false;
    async function poll() {
      const data = await api.fairness();
      if (!cancelled) {
        setScores((prev) => data ? mapFairness(data) : localTFIFallback(prev));
      }
    }
    poll();
    const id = setInterval(poll, intervalMs);
    return () => { cancelled = true; clearInterval(id); };
  }, [intervalMs]);

  return scores;
}

/** Fires POST /simulate-event and returns the full response. */
export async function triggerSimulateEvent(
  nodeId: "submission" | "validation" | "financial" | "disbursement",
  severity: "warning" | "bottleneck" = "bottleneck"
) {
  return api.simulateEvent(nodeId, severity);
}
