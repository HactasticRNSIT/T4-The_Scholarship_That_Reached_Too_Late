"use client";
import { motion, useSpring, useTransform, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const controls = animate(prev.current, value, {
      duration: 1,
      ease: "easeOut",
      onUpdate: (v) => {
        node.textContent = v.toFixed(1);
      },
    });
    prev.current = value;
    return () => controls.stop();
  }, [value]);

  return (
    <span ref={ref} className="font-display-lg text-display-lg text-on-surface leading-none tracking-tighter">
      {value.toFixed(1)}
    </span>
  );
}

export function AnimatedDial({ value }: { value: number }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg className="w-full h-full absolute -rotate-90" viewBox="0 0 100 100">
        <circle className="text-surface-container-highest" cx="50" cy="50" fill="none" r={radius} stroke="currentColor" strokeWidth="2"></circle>
        <motion.circle 
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-primary-container drop-shadow-[0_0_15px_rgba(255,184,0,0.5)]" 
          cx="50" cy="50" fill="none" r={radius} 
          stroke="currentColor" 
          strokeDasharray={circumference} 
          strokeWidth="4">
        </motion.circle>
      </svg>
      <div className="flex flex-col items-center">
        <AnimatedNumber value={value} />
        <span className="font-data-label text-data-label text-on-surface-variant mt-sm">/ 100</span>
      </div>
    </div>
  );
}
