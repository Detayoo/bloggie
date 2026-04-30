// ─────────────────────────────────────────────────────────────
// CustomLoader — Sleek pulsing-bar loader
// ─────────────────────────────────────────────────────────────
// Used anywhere Supabase content is loading: homepage list,
// post detail page, and during kudos submission.
//
// ─── motion/react Animation ───
// Each bar uses motion.div with staggered scaleY + opacity.
//
// ─── Base-style Tokens (spacing, colors) ───
// Bar sizes, gaps, and colors all derive from CSS custom properties.
// ─────────────────────────────────────────────────────────────

"use client"

import { motion } from "motion/react"

interface CustomLoaderProps {
  /** Controls the visual size of the loader */
  size?: "sm" | "md"
  /** Screen-reader-only label */
  label?: string
}

// ─── motion/react Animation ───
// Staggered bar animation: each bar pulses in scaleY with slight delay
const BAR_COUNT = 4

export function CustomLoader({
  size = "md",
  label = "Loading…",
}: CustomLoaderProps) {
  // ─── Base-style Tokens (spacing, colors) ───
  const barWidth = size === "sm" ? 2 : 3
  const barHeight = size === "sm" ? 14 : 20
  const gap = size === "sm" ? 3 : 4

  return (
    <div
      role="status"
      aria-label={label}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: `${gap}px`,
        padding: "var(--space-md)",
      }}
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        // ─── motion/react Animation ───
        <motion.div
          key={i}
          style={{
            width: `${barWidth}px`,
            height: `${barHeight}px`,
            borderRadius: "9999px",
            background: "var(--foreground)",
            opacity: 0.35,
          }}
          animate={{
            scaleY: [1, 2, 1],
            opacity: [0.35, 0.9, 0.35],
          }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            ease: [0.16, 1, 0.3, 1], // ease-out-expo
            delay: i * 0.1,
          }}
        />
      ))}
      {/* Accessible label, visually hidden */}
      <span className="sr-only">{label}</span>
    </div>
  )
}
