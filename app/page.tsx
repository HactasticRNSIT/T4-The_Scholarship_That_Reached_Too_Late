"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SideNavBar } from "@/components/layout/SideNavBar";
import { WorkflowGraph } from "@/components/dashboard/WorkflowGraph";
import { useInterventions, useHeatmap, triggerSimulateEvent } from "@/lib/useSimulatedData";

// ── Severity badge colours ──────────────────────────────────────────────────
const sevBadge: Record<string, string> = {
  High:   "bg-error-container/30 text-error",
  Medium: "bg-primary-container/20 text-primary-fixed-dim",
  Low:    "bg-surface-container-high text-on-surface-variant",
};

// ── Intervention card ───────────────────────────────────────────────────────
function InterventionCard({ alert }: { alert: any }) {
  return (
    <motion.div layout
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}
      className="bg-surface-container-highest/50 rounded-lg p-md border border-outline-variant/20
                 hover:border-primary-fixed/30 transition-colors cursor-pointer"
    >
      <div className="flex justify-between items-start mb-sm">
        <div className={`font-data-label text-data-label ${alert.titleColor}`}>{alert.title}</div>
        <span className={`${sevBadge[alert.severity] ?? ''} px-2 py-0.5 rounded text-caption font-caption`}>
          {alert.severity}
        </span>
      </div>
      <p className="font-caption text-caption text-on-surface-variant mb-md">{alert.description}</p>
      <button className="w-full py-xs rounded bg-white/5 border border-white/10 text-on-surface
                         text-data-value font-data-value hover:bg-white/10 transition-colors">
        {alert.action}
      </button>
    </motion.div>
  );
}

// ── Simulate-event panel ────────────────────────────────────────────────────
const NODES = ["submission", "validation", "financial", "disbursement"] as const;
type NodeId = (typeof NODES)[number];

function SimulatePanel() {
  const [selected, setSelected] = useState<NodeId>("validation");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  async function fire() {
    setBusy(true);
    const res = await triggerSimulateEvent(selected, "bottleneck");
    setBusy(false);
    setToast(res
      ? `⚡ Bottleneck triggered on "${selected}" — auto-decays in 60s`
      : "⚠ Backend unreachable — using local simulation");
    setTimeout(() => setToast(null), 4000);
  }

  return (
    <div className="glass-card rounded-xl p-lg lg:col-span-12 flex flex-col gap-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary-fixed-dim text-[20px]"
            style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          <h3 className="font-h2 text-h2 text-on-surface">Simulate Bottleneck Event</h3>
        </div>
        <span className="font-caption text-caption text-on-surface-variant px-sm py-xs
                         bg-surface-container-highest/40 rounded-full border border-outline-variant/20">
          Backend: <span className="text-primary-fixed-dim">live</span>
        </span>
      </div>

      <div className="flex flex-wrap gap-sm">
        {NODES.map((n) => (
          <button key={n} onClick={() => setSelected(n)}
            className={`px-md py-xs rounded-lg font-data-label text-data-label border transition-all duration-200 capitalize
              ${selected === n
                ? "bg-primary-container text-on-primary-container border-primary-container shadow-[0_0_12px_rgba(255,184,0,0.25)]"
                : "bg-surface-container-high border-outline-variant/30 text-on-surface-variant hover:border-primary-fixed-dim/40 hover:text-on-surface"
              }`}>
            {n}
          </button>
        ))}

        <motion.button whileTap={{ scale: 0.97 }} onClick={fire} disabled={busy}
          className="ml-auto px-lg py-xs rounded-lg bg-error-container/30 border border-error/30 text-error
                     font-data-label text-data-label hover:bg-error-container/50 transition-colors
                     disabled:opacity-50 flex items-center gap-xs">
          {busy ? (
            <>
              <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="material-symbols-outlined text-[16px] inline-block">progress_activity</motion.span>
              Triggering…
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              Trigger Bottleneck
            </>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
            className="font-caption text-caption text-primary-fixed-dim bg-surface-container-high
                       border border-outline-variant/30 rounded-lg px-md py-sm">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const alerts    = useInterventions(5000);
  const heatCells = useHeatmap(4000);

  return (
    <>
      <div className="ambient-bg">
        <div className="ambient-glow" /><div className="ambient-wave" />
      </div>
      <SideNavBar />

      <main className="flex-1 ml-20 mt-16 p-lg max-w-container-max mx-auto w-[calc(100%-5rem)] relative z-10 flex flex-col gap-xl">

        {/* Hero */}
        <section className="flex flex-col gap-sm py-xl border-b border-outline-variant/10">
          <div className="flex items-center gap-sm text-on-surface-variant bg-surface-container-highest/30
                          backdrop-blur-md px-sm py-xs rounded-full w-max border border-outline-variant/20 mb-md">
            <span className="w-2 h-2 rounded-full bg-primary-fixed-dim shadow-[0_0_8px_rgba(255,184,0,0.5)]" />
            <span className="font-caption text-caption">Live Environment: Production</span>
          </div>
          <h1 className="font-display-sm text-display-sm text-on-surface tracking-tight">MRI Workflow Console</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Real-time monitoring of scholarship processing nodes. Detect bottlenecks and intervene instantly.
          </p>
        </section>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg auto-rows-min">

          {/* Workflow graph */}
          <div className="glass-card rounded-xl p-lg lg:col-span-8 flex flex-col gap-lg min-h-[400px]">
            <div className="flex justify-between items-center">
              <h2 className="font-h2 text-h2 text-primary-fixed">Live Workflow Graph</h2>
              <div className="flex items-center gap-xs text-caption font-caption text-on-surface-variant">
                <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="material-symbols-outlined text-[16px] inline-block"
                  style={{ fontVariationSettings: "'FILL' 0" }}>sync</motion.span>
                Auto-syncing
              </div>
            </div>
            <WorkflowGraph />
          </div>

          {/* Interventions */}
          <div className="glass-card rounded-xl p-lg lg:col-span-4 flex flex-col gap-md">
            <div className="flex items-center gap-sm border-b border-outline-variant/20 pb-sm mb-sm">
              <span className="material-symbols-outlined text-primary-fixed-dim"
                style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <h3 className="font-h2 text-h2 text-on-surface">Interventions</h3>
            </div>
            <div className="flex flex-col gap-sm overflow-y-auto pr-xs">
              <AnimatePresence mode="popLayout">
                {alerts.map((a) => <InterventionCard key={a.id} alert={a} />)}
              </AnimatePresence>
            </div>
          </div>

          {/* Simulate-event panel — wired to FastAPI */}
          <SimulatePanel />

          {/* Heatmap */}
          <div className="glass-card rounded-xl p-lg lg:col-span-12 flex flex-col gap-md">
            <h3 className="font-h2 text-h2 text-on-surface">Stage Heatmap (24h)</h3>
            <div className="grid grid-cols-12 gap-xs h-32 mt-sm">
              {heatCells.map((cls, i) => (
                <motion.div key={i} animate={{ opacity: [0.7, 1] }} transition={{ duration: 0.6 }}
                  className={`${cls} rounded col-span-1 transition-colors duration-700`} />
              ))}
            </div>
            <div className="flex justify-between text-caption font-caption text-on-surface-variant mt-xs">
              <span>00:00</span><span>12:00</span><span>23:59</span>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
