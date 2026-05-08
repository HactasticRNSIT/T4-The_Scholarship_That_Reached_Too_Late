"use client";
import { motion } from "framer-motion";

export function AnimatedProgress({ label, value, percentage, colorClass }: { label: string, value: string, percentage: number, colorClass: string }) {
  return (
    <div className="flex flex-col gap-sm">
      <div className="flex justify-between items-center">
        <span className="font-data-label text-data-label text-on-surface">{label}</span>
        <motion.span
          key={value}
          initial={{ opacity: 0.5, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`font-data-value text-data-value ${colorClass.includes('primary') ? 'text-primary-fixed-dim' : 'text-on-surface-variant'}`}
        >
          {value}
        </motion.span>
      </div>
      <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
        <motion.div 
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${colorClass} rounded-full relative border border-outline-variant/50`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10"></div>
        </motion.div>
      </div>
    </div>
  );
}
