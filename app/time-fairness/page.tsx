import { AnimatedDial } from "@/components/metrics/AnimatedDial";
import { AnimatedProgress } from "@/components/metrics/AnimatedProgress";

export default function TimeFairness() {
  return (
    <>
      <div className="fluid-bg"></div>

      <main className="flex-grow pt-[104px] pb-xxl px-gutter max-w-container-max mx-auto w-full flex flex-col gap-xl">
        {/* Header Section */}
        <section className="flex flex-col gap-sm">
          <h1 className="font-display-sm text-display-sm text-on-surface tracking-tight gradient-text">Time Fairness Intelligence</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Real-time analysis of processing velocity and demographic parity across regional compute clusters.</p>
        </section>

        {/* Bento Grid Layout */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-lg auto-rows-[minmax(180px,auto)]">
          {/* Global TFI Score (Hero Card) */}
          <div className="glass-panel rounded-xl p-lg col-span-1 md:col-span-4 flex flex-col justify-between relative overflow-hidden group">
            <div className="flex justify-between items-start mb-lg relative z-10">
              <h2 className="font-h2 text-h2 text-on-surface">Global TFI Score</h2>
              <span className="material-symbols-outlined text-primary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>speed</span>
            </div>
            
            <div className="flex flex-col items-center justify-center flex-grow relative z-10 mt-xl mb-xl">
              <AnimatedDial value={84.2} />
            </div>

            <div className="flex justify-between items-center pt-md border-t border-outline-variant/20 relative z-10">
              <span className="font-caption text-caption text-on-surface-variant">System Status</span>
              <div className="flex items-center gap-sm">
                <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
                <span className="font-data-label text-data-label text-primary-fixed">Optimal</span>
              </div>
            </div>
          </div>

          {/* Index Breakdown */}
          <div className="glass-panel rounded-xl p-lg col-span-1 md:col-span-8 flex flex-col gap-lg">
            <div className="flex justify-between items-center mb-md border-b border-outline-variant/20 pb-sm">
              <h2 className="font-h2 text-h2 text-on-surface">Index Breakdown</h2>
              <span className="material-symbols-outlined text-on-surface-variant">analytics</span>
            </div>
            <div className="flex flex-col gap-xl mt-md">
              <AnimatedProgress label="Processing Velocity" value="92%" percentage={92} colorClass="bg-primary-container" />
              <AnimatedProgress label="Demographic Parity" value="78%" percentage={78} colorClass="bg-surface-variant" />
              <AnimatedProgress label="Regional Variance" value="88%" percentage={88} colorClass="bg-surface-variant" />
            </div>
          </div>

          {/* Geospatial Delay Clusters */}
          <div className="glass-panel rounded-xl p-0 col-span-1 md:col-span-12 relative h-[400px] flex flex-col overflow-hidden border border-outline-variant/40">
            <div className="p-lg absolute top-0 left-0 w-full flex justify-between items-center z-20 bg-gradient-to-b from-surface/80 to-transparent">
              <h2 className="font-h2 text-h2 text-on-surface">Geospatial Delay Clusters</h2>
              <span className="material-symbols-outlined text-on-surface-variant">public</span>
            </div>
            {/* Abstract Map Image Placeholder */}
            <div className="absolute inset-0 w-full h-full z-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                alt="Abstract representation of global network nodes" 
                className="w-full h-full object-cover opacity-40 mix-blend-screen" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAikmKKo5f88ijmkJxxgBAo6zpXHL5ggTSlamXI0kte-jgwO720T1iTjaDdLsqvs24xBv54oXjrjldlZjVaKFo2-8dbLEuRMBw_YMa6qIOG8IMeC2b2wXH9Rq0lOXIm5bIHcHwVvTH3AX9QNiN9NA0kAwAOfOLXQ-eKvTUK3x-C7AA-TBWbJZdjGMExvQuq80-yJDS8JGRlUgqPaogSr4OeBYuaYgyzSd4bfc1P5szSllyFJssafOsFqHsDsZpaNT_FI_4x3900OpyN"
              />
            </div>
            {/* Overlay Data Points (Simulated) */}
            <div className="absolute top-1/3 left-1/4 z-20 flex flex-col items-center">
              <div className="w-3 h-3 bg-primary-container rounded-full ambient-glow-panel animate-pulse"></div>
              <span className="font-caption text-caption text-primary-fixed mt-xs bg-surface/80 px-xs rounded">NA-East</span>
            </div>
            <div className="absolute top-1/2 left-2/3 z-20 flex flex-col items-center">
              <div className="w-2 h-2 bg-error rounded-full shadow-[0_0_15px_rgba(255,180,171,0.6)]"></div>
              <span className="font-caption text-caption text-error mt-xs bg-surface/80 px-xs rounded">EU-Central</span>
            </div>
          </div>

          {/* Explanatory Cards */}
          <div className="col-span-1 md:col-span-6 glass-panel rounded-xl p-lg flex flex-col gap-md">
            <div className="flex items-center gap-md border-b border-outline-variant/20 pb-sm">
              <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <h3 className="font-h2 text-h2 text-on-surface">EU-Central Latency Spike</h3>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
              Sub-optimal demographic parity detected due to a 450ms increase in routing delay across secondary EU nodes. Traffic is currently being rerouted through high-availability pipelines to mitigate fairness degradation.
            </p>
            <div className="mt-auto pt-md flex justify-between items-center">
              <span className="font-data-label text-data-label text-on-surface-variant">Impact: High</span>
              <button className="font-data-label text-data-label text-primary hover:text-primary-fixed transition-colors flex items-center gap-xs">
                View Logs <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="col-span-1 md:col-span-6 glass-panel rounded-xl p-lg flex flex-col gap-md">
            <div className="flex items-center gap-md border-b border-outline-variant/20 pb-sm">
              <span className="material-symbols-outlined text-primary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
              <h3 className="font-h2 text-h2 text-on-surface">NA-East Optimization</h3>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
              Recent deployment of dynamic load balancing has reduced regional variance by 12%. Processing velocity remains stable at peak thresholds, contributing positively to the Global TFI score.
            </p>
            <div className="mt-auto pt-md flex justify-between items-center">
              <span className="font-data-label text-data-label text-on-surface-variant">Impact: Positive</span>
              <button className="font-data-label text-data-label text-primary hover:text-primary-fixed transition-colors flex items-center gap-xs">
                View Metrics <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
