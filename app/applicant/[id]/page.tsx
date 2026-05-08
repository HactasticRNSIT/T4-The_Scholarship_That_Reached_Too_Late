"use client";

import { useEffect, useState } from "react";
import { api, ApplicantResponse } from "@/lib/api";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ApplicantDashboard() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const decodedId = decodeURIComponent(id || "");
  
  const [data, setData] = useState<ApplicantResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (decodedId) {
      api.applicant(decodedId).then((res) => {
        setData(res);
        setLoading(false);
      });
    }
  }, [decodedId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center ambient-bg text-on-surface">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="material-symbols-outlined text-[32px] text-primary-fixed"
        >
          progress_activity
        </motion.span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center ambient-bg text-on-surface">
        Failed to load applicant data.
      </div>
    );
  }

  // Choose a nice gradient based on the rating color
  const ratingColorMap: Record<string, string> = {
    red: "bg-error-container text-on-error-container border-error/30",
    orange: "bg-orange-900/30 text-orange-200 border-orange-500/30",
    yellow: "bg-yellow-900/30 text-yellow-200 border-yellow-500/30",
  };

  const ratingClass = ratingColorMap[data.rating_color] || ratingColorMap["yellow"];

  return (
    <div className="min-h-screen ambient-bg p-8 pt-24 text-on-surface relative">
      <div className="ambient-glow"></div>
      <div className="ambient-wave"></div>
      
      <div className="max-w-5xl mx-auto relative z-10 flex flex-col gap-lg">
        {/* Header */}
        <div className="flex items-center justify-between glass-panel p-md rounded-xl">
          <div className="flex items-center gap-md">
            <Link href="/" className="p-sm bg-surface-container-high rounded-full hover:bg-surface-container-highest transition">
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </Link>
            <div>
              <h1 className="font-h1 text-h2">{data.student_name}</h1>
              <p className="font-caption text-on-surface-variant">ID: {data.application_id}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-caption text-on-surface-variant">{data.scholarship_name}</p>
            <p className="font-body-md">Status: <span className="text-primary-fixed">{data.current_stage}</span></p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {/* Delay Rating Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`col-span-1 glass-card p-xl rounded-xl border flex flex-col items-center justify-center text-center gap-md ${ratingClass}`}
          >
            <h2 className="font-h2 text-h3">Delay Rating</h2>
            <div className="text-[48px] font-bold tracking-tighter uppercase">{data.delay_rating}</div>
            <p className="font-body-md opacity-80">Total Delay: {data.time_lapse_total}</p>
          </motion.div>

          {/* AI Recommendation */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="col-span-1 md:col-span-2 glass-card p-xl rounded-xl flex flex-col gap-md"
          >
            <div className="flex items-center gap-sm text-primary-fixed">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>neurology</span>
              <h2 className="font-h2 text-h3">AI Analysis</h2>
            </div>
            <p className="font-body-lg text-on-surface-variant leading-relaxed">
              {data.ai_recommendation}
            </p>
            {data.bottleneck_detected && (
              <div className="mt-auto inline-flex items-center gap-xs px-sm py-xs bg-error-container/20 text-error border border-error/30 rounded-full font-caption text-caption w-fit">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                Bottleneck Detected
              </div>
            )}
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-xl rounded-xl"
        >
          <h2 className="font-h2 text-h3 mb-lg">Application Timeline</h2>
          <div className="relative border-l-2 border-outline-variant/30 ml-md">
            {data.stages.map((stage, i) => (
              <div key={stage.id} className="mb-8 ml-6 relative">
                {/* Node dot */}
                <div className={`absolute -left-[33px] w-4 h-4 rounded-full border-2 ${
                  stage.status === "completed" ? "bg-primary-fixed border-primary-fixed" :
                  stage.is_delayed ? "bg-error border-error animate-pulse" :
                  stage.status === "active" ? "bg-primary-container border-primary-fixed" :
                  "bg-surface-container-high border-outline-variant/50"
                }`}></div>
                
                <div className={`p-md rounded-lg border ${
                  stage.is_delayed ? "bg-error-container/10 border-error/50 shadow-[0_0_15px_rgba(255,84,73,0.15)]" : 
                  "bg-surface-container border-outline-variant/20"
                }`}>
                  <div className="flex items-center justify-between mb-xs">
                    <h3 className="font-data-label text-data-label text-lg">{stage.label}</h3>
                    <span className={`font-caption text-caption px-xs py-1 rounded ${
                      stage.status === "completed" ? "bg-primary-fixed-dim/20 text-primary-fixed" :
                      stage.status === "active" ? "bg-surface-container-highest text-on-surface" :
                      "text-on-surface-variant/50"
                    }`}>
                      {stage.status.toUpperCase()}
                    </span>
                  </div>
                  {stage.status !== "pending" && (
                    <p className={`font-caption text-caption ${stage.is_delayed ? "text-error font-bold" : "text-on-surface-variant"}`}>
                      Time Spent: {stage.time_spent} {stage.is_delayed && "(Delayed)"}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
