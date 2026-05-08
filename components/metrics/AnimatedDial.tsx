"use client";
import { motion } from "framer-motion";

export function AnimatedDial({ value }: { value: number }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg className="w-full h-full absolute -rotate-90" viewBox="0 0 100 100">
        <circle className="text-surface-container-highest" cx="50" cy="50" fill="none" r={radius} stroke="currentColor" strokeWidth="2"></circle>
        <motion.circle 
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-primary-container drop-shadow-[0_0_15px_rgba(255,184,0,0.5)]" 
          cx="50" cy="50" fill="none" r={radius} 
          stroke="currentColor" 
          strokeDasharray={circumference} 
          strokeWidth="4">
        </motion.circle>
      </svg>
      <div className="flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="font-display-lg text-display-lg text-on-surface leading-none tracking-tighter"
        >
          {value}
        </motion.span>
        <span className="font-data-label text-data-label text-on-surface-variant mt-sm">/ 100</span>
      </div>
    </div>
  );
}
