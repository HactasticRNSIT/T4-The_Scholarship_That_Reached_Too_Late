import { SideNavBar } from "@/components/layout/SideNavBar";
import { WorkflowGraph } from "@/components/dashboard/WorkflowGraph";

export default function Dashboard() {
  return (
    <>
      {/* Ambient Background */}
      <div className="ambient-bg">
        <div className="ambient-glow"></div>
        <div className="ambient-wave"></div>
      </div>

      <SideNavBar />

      {/* Main Content Area */}
      <main className="flex-1 ml-20 mt-16 p-lg max-w-container-max mx-auto w-[calc(100%-5rem)] relative z-10 flex flex-col gap-xl">
        {/* Hero Section / Context */}
        <section className="flex flex-col gap-sm py-xl border-b border-outline-variant/10">
          <div className="flex items-center gap-sm text-on-surface-variant bg-surface-container-highest/30 backdrop-blur-md px-sm py-xs rounded-full w-max border border-outline-variant/20 mb-md">
            <span className="w-2 h-2 rounded-full bg-primary-fixed-dim shadow-[0_0_8px_rgba(255,184,0,0.5)]"></span>
            <span className="font-caption text-caption">Live Environment: Production</span>
          </div>
          <h1 className="font-display-sm text-display-sm text-on-surface tracking-tight">MRI Workflow Console</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Real-time monitoring of scholarship processing nodes. Detect bottlenecks and intervene instantly.</p>
        </section>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg auto-rows-min">
          {/* Live Workflow Graph (Hero Card) */}
          <div className="glass-card rounded-xl p-lg lg:col-span-8 flex flex-col gap-lg min-h-[400px]">
            <div className="flex justify-between items-center">
              <h2 className="font-h2 text-h2 text-primary-fixed">Live Workflow Graph</h2>
              <div className="flex items-center gap-xs text-caption font-caption text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 0" }}>sync</span>
                Auto-syncing
              </div>
            </div>
            {/* Graph Visualization Container */}
            <WorkflowGraph />
          </div>

          {/* Intervention Recommendations Panel */}
          <div className="glass-card rounded-xl p-lg lg:col-span-4 flex flex-col gap-md">
            <div className="flex items-center gap-sm border-b border-outline-variant/20 pb-sm mb-sm">
              <span className="material-symbols-outlined text-primary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <h3 className="font-h2 text-h2 text-on-surface">Interventions</h3>
            </div>
            <div className="flex flex-col gap-sm overflow-y-auto pr-xs">
              {/* Item 1 */}
              <div className="bg-surface-container-highest/50 rounded-lg p-md border border-outline-variant/20 hover:border-primary-fixed/30 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-sm">
                  <div className="font-data-label text-data-label text-primary-fixed">Scale Validation Node</div>
                  <span className="bg-error-container/30 text-error px-2 py-0.5 rounded text-caption font-caption">High</span>
                </div>
                <p className="font-caption text-caption text-on-surface-variant mb-md">Queue depth exceeding thresholds by 40%.</p>
                <button className="w-full py-xs rounded bg-white/5 border border-white/10 text-on-surface text-data-value font-data-value hover:bg-white/10 transition-colors">Deploy Hotfix</button>
              </div>
              {/* Item 2 */}
              <div className="bg-surface-container-highest/50 rounded-lg p-md border border-outline-variant/20 hover:border-white/20 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-sm">
                  <div className="font-data-label text-data-label text-on-surface">Database Indexing</div>
                  <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded text-caption font-caption">Low</span>
                </div>
                <p className="font-caption text-caption text-on-surface-variant mb-md">Routine optimization required for 'Financial' table.</p>
                <button className="w-full py-xs rounded bg-white/5 border border-white/10 text-on-surface text-data-value font-data-value hover:bg-white/10 transition-colors">Schedule Job</button>
              </div>
            </div>
          </div>

          {/* Stage Heatmap */}
          <div className="glass-card rounded-xl p-lg lg:col-span-12 flex flex-col gap-md">
            <h3 className="font-h2 text-h2 text-on-surface">Stage Heatmap (24h)</h3>
            <div className="grid grid-cols-12 gap-xs h-32 mt-sm">
              <div className="bg-surface-container-high rounded col-span-1"></div>
              <div className="bg-surface-container-highest rounded col-span-1"></div>
              <div className="bg-surface-container-highest rounded col-span-1"></div>
              <div className="bg-outline-variant/40 rounded col-span-1"></div>
              <div className="bg-outline-variant/60 rounded col-span-1"></div>
              <div className="bg-primary-fixed-dim/40 rounded col-span-1 relative group">
                <div className="absolute inset-0 bg-primary-fixed-dim/20 rounded"></div>
              </div>
              <div className="bg-primary-fixed-dim/60 rounded col-span-1"></div>
              <div className="bg-primary-fixed/80 rounded col-span-1 shadow-[0_0_15px_rgba(255,184,0,0.3)]"></div>
              <div className="bg-primary-fixed-dim/50 rounded col-span-1"></div>
              <div className="bg-outline-variant/50 rounded col-span-1"></div>
              <div className="bg-surface-container-highest rounded col-span-1"></div>
              <div className="bg-surface-container-high rounded col-span-1"></div>
            </div>
            <div className="flex justify-between text-caption font-caption text-on-surface-variant mt-xs">
              <span>00:00</span>
              <span>12:00</span>
              <span>23:59</span>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
