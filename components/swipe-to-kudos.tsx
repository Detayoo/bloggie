// ─────────────────────────────────────────────────────────────
// SwipeToKudos — Sliding Button (Base Design System spec)
// ─────────────────────────────────────────────────────────────
// Implements Uber's Base "Sliding Button" pattern:
// - Container (track) + swipeable handle (affordance)
// - Single arrow icon on handle indicating swipe direction
// - High-contrast primary handle on muted track
// - Action triggers at designated threshold
// - Same height as standard buttons
//
// ─── motion/react Gesture + Animation ───
// Uses motion.div drag="x" for the swipe gesture and layout 
// animations for state changes.
//
// ─── use-sound Integration ───
// Plays tick sounds at drag milestones and kudos sound on success.
//
// ─── Base-style Tokens (spacing, colors) ───
// Sizing and radius refined to match Uber's 'Slide to continue' UI.
// ─────────────────────────────────────────────────────────────

"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import {
  motion,
  useMotionValue,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
} from "motion/react"
import { useAppSound } from "@/hooks/use-app-sound"
import { CustomLoader } from "@/components/custom-loader"

interface SwipeToKudosProps {
  /** Current kudos count */
  kudosCount: number
  /** Whether a kudos submission is in progress */
  isSubmitting: boolean
  /** Callback to fire when the swipe completes */
  onSwipeComplete: () => void
}

// ─── Uber Sliding Button Geometry ───
const TRACK_HEIGHT = 56
const HANDLE_SIZE = 48 // Slightly larger handle for better grip
const TRACK_PADDING = 4
const SWIPE_THRESHOLD = 0.85

export function SwipeToKudos({
  kudosCount,
  isSubmitting,
  onSwipeComplete,
}: SwipeToKudosProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [trackWidth, setTrackWidth] = useState(0)
  const [state, setState] = useState<"idle" | "dragging" | "complete">("idle")
  const lastMilestone = useRef(0)

  // ─── use-sound Integration ───
  const { play: playTick } = useAppSound("tick")
  const { play: playSuccess } = useAppSound("success")

  // ─── motion/react Gesture + Animation ───
  const x = useMotionValue(0)
  const maxDrag = trackWidth - HANDLE_SIZE - TRACK_PADDING * 2

  // Progress: 0 → 1
  const progress = useTransform(x, [0, Math.max(maxDrag, 1)], [0, 1])
  // Hint text fades out as user starts dragging
  const hintOpacity = useTransform(x, [0, 60], [1, 0])

  // Measure track
  useEffect(() => {
    function measure() {
      if (trackRef.current) {
        setTrackWidth(trackRef.current.offsetWidth)
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  // Tick sounds
  useMotionValueEvent(progress, "change", (latest) => {
    const milestone = Math.floor(latest * 4)
    if (milestone > lastMilestone.current && milestone > 0 && milestone < 4) {
      playTick()
      lastMilestone.current = milestone
    }
  })

  const handleDragEnd = useCallback(() => {
    const currentProgress = progress.get()
    if (currentProgress > SWIPE_THRESHOLD) {
      setState("complete")
      playSuccess()
      onSwipeComplete()

      // Reset after celebration
      setTimeout(() => {
        setState("idle")
        x.set(0)
        lastMilestone.current = 0
      }, 2500)
    } else {
      setState("idle")
      lastMilestone.current = 0
    }
  }, [progress, playSuccess, onSwipeComplete, x])

  if (isSubmitting && state !== "complete") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: TRACK_HEIGHT,
          borderRadius: 12,
          background: "#F3F3F3",
        }}
      >
        <CustomLoader size="sm" label="Sending kudos…" />
      </div>
    )
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-md)",
        alignItems: "center",
        width: "100%",
      }}
    >
      {/* ── Track (container) ── */}
      <div
        ref={trackRef}
        style={{
          position: "relative",
          width: "100%",
          height: TRACK_HEIGHT,
          borderRadius: 12, // Matches Uber 'Slide to continue' UI
          background: "#F3F3F3", // Light clean gray
          overflow: "hidden",
          touchAction: "none",
        }}
      >
        {/* ── Hint label ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px", // Larger, bolder text like reference
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#000000",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          <AnimatePresence>
            {state === "complete" ? (
              <motion.span
                key="thanks"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ 
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                  mass: 0.8
                }}
                style={{ position: "absolute" }}
              >
                thanks for reading ✓
              </motion.span>
            ) : (
              <motion.span
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ opacity: hintOpacity, position: "absolute" }}
              >
                slide to salute
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* ── Draggable Handle (affordance) ── */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: Math.max(maxDrag, 0) }}
          dragElastic={0.1} // More 'give' at the edges
          dragMomentum={false}
          onDragStart={() => setState("dragging")}
          onDragEnd={handleDragEnd}
          style={{
            x,
            position: "absolute",
            top: TRACK_PADDING,
            left: TRACK_PADDING,
            width: HANDLE_SIZE,
            height: HANDLE_SIZE,
            borderRadius: 10, // Rounded square like reference
            background: "#000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: state === "complete" ? "default" : "grab",
            zIndex: 2,
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          }}
          whileTap={{ scale: state === "complete" ? 1 : 0.98 }}
          animate={
            state === "complete"
              ? { x: maxDrag, scale: 1 }
              : state === "idle"
                ? { x: 0, scale: 1 }
                : {}
          }
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 35,
            mass: 0.8,
          }}
          role="slider"
        >
          {/* Stylized Uber-style arrow icon */}
          <AnimatePresence mode="wait">
            {state === "complete" ? (
              <motion.svg
                key="check"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                <path
                  d="M5 12l5 5L20 7"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            ) : (
              <motion.svg
                key="arrow"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Custom Uber-style arrow: tail with line-dot */}
                <path
                  d="M4 12h16M13 5l7 7-7 7"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="4" y="11" width="2" height="2" fill="#FFFFFF" rx="1" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Kudos Count ── */}
      <motion.p
        key={kudosCount}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          fontSize: "14px",
          color: "var(--muted-foreground)",
          fontWeight: 500,
          margin: 0,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {kudosCount} kudos
      </motion.p>
    </div>
  )
}
