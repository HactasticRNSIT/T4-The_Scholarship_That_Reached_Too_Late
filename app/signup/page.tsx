"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

function StrengthBar({ password }: { password: string }) {
  const strength = password.length === 0 ? 0
    : password.length < 6 ? 1
    : password.length < 10 && !/[^a-zA-Z0-9]/.test(password) ? 2
    : password.length >= 10 && /[^a-zA-Z0-9]/.test(password) && /[0-9]/.test(password) ? 4
    : 3;

  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["", "bg-error", "bg-primary-fixed-dim/60", "bg-primary-fixed-dim", "bg-primary-container"];
  const textColors = ["", "text-error", "text-primary-fixed-dim/60", "text-primary-fixed-dim", "text-primary-container"];

  if (!password) return null;

  return (
    <div className="flex flex-col gap-xs mt-xs">
      <div className="flex gap-xs">
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: i <= strength ? 1 : 0.1 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className={`h-1 flex-1 rounded-full origin-left ${i <= strength ? colors[strength] : "bg-surface-container-highest"}`}
          />
        ))}
      </div>
      <span className={`font-caption text-caption ${textColors[strength]}`}>{labels[strength]}</span>
    </div>
  );
}

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name || !email || !password || !confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!agreed) {
      setError("Please accept the terms to continue.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/";
    }, 2000);
  }

  return (
    <>
      <div className="ambient-bg">
        <div className="ambient-glow"></div>
        <div className="ambient-wave"></div>
      </div>

      <div className="min-h-screen flex flex-col items-center justify-center px-gutter py-xl relative z-10 pt-24">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-xl flex flex-col items-center gap-sm"
        >
          <Link href="/" className="flex items-center gap-sm text-primary-fixed font-h1 text-h1 font-bold tracking-tight">
            <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>album</span>
            ScholarshipAI
          </Link>
          <p className="font-caption text-caption text-on-surface-variant">AI-powered Governance Observability</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card rounded-xl p-xl w-full max-w-[440px] flex flex-col gap-lg"
        >
          {/* Header */}
          <div className="flex flex-col gap-xs">
            <h1 className="font-h1 text-h1 text-on-surface">Create an account</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Join the MRI network today</p>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex items-center gap-sm bg-error-container/20 border border-error/30 rounded-lg px-md py-sm"
            >
              <span className="material-symbols-outlined text-error text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
              <span className="font-caption text-caption text-error">{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-md">
            {/* Full Name */}
            <div className="flex flex-col gap-xs">
              <label htmlFor="signup-name" className="font-data-label text-data-label text-on-surface-variant">
                Full name
              </label>
              <div className="relative">
                <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                  person
                </span>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full pl-[44px] pr-md py-sm rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary-fixed-dim/60 focus:ring-1 focus:ring-primary-fixed-dim/30 transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-xs">
              <label htmlFor="signup-email" className="font-data-label text-data-label text-on-surface-variant">
                Email address
              </label>
              <div className="relative">
                <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                  mail
                </span>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-[44px] pr-md py-sm rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary-fixed-dim/60 focus:ring-1 focus:ring-primary-fixed-dim/30 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-xs">
              <label htmlFor="signup-password" className="font-data-label text-data-label text-on-surface-variant">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                  lock
                </span>
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full pl-[44px] pr-[44px] py-sm rounded-lg bg-surface-container-high border border-outline-variant/40 text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary-fixed-dim/60 focus:ring-1 focus:ring-primary-fixed-dim/30 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
              <StrengthBar password={password} />
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-xs">
              <label htmlFor="signup-confirm" className="font-data-label text-data-label text-on-surface-variant">
                Confirm password
              </label>
              <div className="relative">
                <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                  lock_reset
                </span>
                <input
                  id="signup-confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter password"
                  className={`w-full pl-[44px] pr-[44px] py-sm rounded-lg bg-surface-container-high border text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/50 focus:outline-none transition-colors focus:ring-1 ${
                    confirm && confirm !== password
                      ? "border-error/60 focus:border-error/80 focus:ring-error/20"
                      : "border-outline-variant/40 focus:border-primary-fixed-dim/60 focus:ring-primary-fixed-dim/30"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>
                    {showConfirm ? "visibility_off" : "visibility"}
                  </span>
                </button>
                {confirm && password && confirm === password && (
                  <span className="absolute right-[44px] top-1/2 -translate-y-1/2 material-symbols-outlined text-primary-container text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                )}
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-sm cursor-pointer group">
              <div className="relative mt-0.5 shrink-0">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="sr-only"
                />
                <div
                  onClick={() => setAgreed(!agreed)}
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 ${
                    agreed
                      ? "bg-primary-container border-primary-container"
                      : "bg-surface-container-high border-outline-variant/50 group-hover:border-primary-fixed-dim/50"
                  }`}
                >
                  {agreed && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="material-symbols-outlined text-on-primary-container text-[12px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check
                    </motion.span>
                  )}
                </div>
              </div>
              <span className="font-caption text-caption text-on-surface-variant leading-relaxed">
                I agree to the{" "}
                <Link href="#" className="text-primary-fixed-dim hover:text-primary-fixed underline underline-offset-2 transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-primary-fixed-dim hover:text-primary-fixed underline underline-offset-2 transition-colors">
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileTap={{ scale: 0.98 }}
              className="w-full py-sm rounded-lg bg-primary-container text-on-primary-container font-data-label text-data-label glowing-primary hover:bg-primary-fixed transition-all duration-300 flex items-center justify-center gap-sm mt-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="material-symbols-outlined text-[18px] inline-block"
                  >
                    progress_activity
                  </motion.span>
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_forward</span>
                </>
              )}
            </motion.button>
          </form>

          {/* Footer link */}
          <p className="text-center font-caption text-caption text-on-surface-variant">
            Already have an account?{" "}
            <Link href="/login" className="text-primary-fixed-dim hover:text-primary-fixed transition-colors font-data-label text-data-label">
              Sign in
            </Link>
          </p>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-lg font-caption text-caption text-on-surface-variant/50 text-center"
        >
          © 2024 AI Scholarship Infrastructure
        </motion.p>
      </div>
    </>
  );
}
