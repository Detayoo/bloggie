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
// Uses motion.div drag="x" for the swipe gesture, animated
// fill for progress, and layout animations for state changes.
//
// ─── use-sound Integration ───
// Plays tick sounds at drag milestones and kudos sound on success.
//
// ─── Base-style Tokens (spacing, colors) ───
// All sizing derives from CSS custom properties and the design
// token system defined in globals.css.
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

// ─── Base Sliding Button Geometry ───
// Matches standard button height from Base design system
const TRACK_HEIGHT = 56
const HANDLE_SIZE = 44
const TRACK_PADDING = 6
// Threshold: 85% — forgiving but intentional (Base recommends configurable thresholds)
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

  // Progress: 0 → 1 as handle moves across track
  const progress = useTransform(x, [0, Math.max(maxDrag, 1)], [0, 1])
  // Fill bar width — follows handle position
  const fillWidth = useTransform(
    x,
    [0, Math.max(maxDrag, 1)],
    [HANDLE_SIZE + TRACK_PADDING * 2, trackWidth]
  )
  // Fill opacity — subtle ramp as user drags
  const fillOpacity = useTransform(x, [0, Math.max(maxDrag, 1)], [0, 0.2])
  // Hint text fades out as user starts dragging
  const hintOpacity = useTransform(x, [0, 40], [1, 0])

  // Measure track on mount + resize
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

  // ─── use-sound Integration ───
  // Tick sounds at 25%, 50%, 75% milestones during drag
  useMotionValueEvent(progress, "change", (latest) => {
    const milestone = Math.floor(latest * 4)
    if (milestone > lastMilestone.current && milestone > 0 && milestone < 4) {
      playTick()
      lastMilestone.current = milestone
    }
  })

  // ─── motion/react Gesture + Animation ───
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
      }, 2200)
    } else {
      // Snap back to start
      setState("idle")
      lastMilestone.current = 0
    }
  }, [progress, playSuccess, onSwipeComplete, x])

  // ── Loading: show CustomLoader inside the track ──
  if (isSubmitting && state !== "complete") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: TRACK_HEIGHT,
          borderRadius: 16,
          background: "var(--muted)",
          border: "1px solid var(--border)",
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
        gap: "var(--space-sm)",
        alignItems: "center",
      }}
    >
      {/* ── Track (container) ── */}
      {/* ─── Base-style Tokens (spacing, colors) ─── */}
      <div
        ref={trackRef}
        style={{
          position: "relative",
          width: "100%",
          height: TRACK_HEIGHT,
          borderRadius: 8,
          background: "var(--muted)",
          overflow: "hidden",
          touchAction: "none",
          border: "1px solid var(--border)",
        }}
      >
        {/* ── Progress fill — accent color follows handle ── */}
        {/* ─── motion/react Animation ─── */}
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: fillWidth,
            borderRadius: 8,
            background: "var(--foreground)",
            opacity: fillOpacity,
            pointerEvents: "none",
          }}
        />

        {/* ── Hint label ── */}
        {/* ─── Base-style Tokens (spacing, colors) ─── */}
        <motion.span
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.02em",
            color: "var(--muted-foreground)",
            opacity: hintOpacity,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          <AnimatePresence mode="wait">
            {state === "complete" ? (
              <motion.span
                key="thanks"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{ color: "var(--foreground)", fontWeight: 600 }}
              >
                Kudos sent ✓
              </motion.span>
            ) : (
              <motion.span
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                slide to send kudos
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>

        {/* ── Draggable Handle (affordance) ── */}
        {/* ─── motion/react Gesture + Animation ─── */}
        {/* Base spec: high-contrast primary background, single arrow icon */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: Math.max(maxDrag, 0) }}
          dragElastic={0.05}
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
            borderRadius: 12,
            // Base spec: high-contrast primary for the affordance
            background: state === "complete"
              ? "var(--foreground)"
              : "var(--foreground)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: state === "complete" ? "default" : "grab",
            zIndex: 2,
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          }}
          whileTap={{ scale: state === "complete" ? 1 : 0.95 }}
          animate={
            state === "complete"
              ? { x: maxDrag, scale: 1 }
              : state === "idle"
                ? { x: 0, scale: 1 }
                : {}
          }
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
          }}
          role="slider"
          aria-label="Slide to send kudos"
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              setState("complete")
              playSuccess()
              onSwipeComplete()
              setTimeout(() => {
                setState("idle")
                x.set(0)
                lastMilestone.current = 0
              }, 2200)
            }
          }}
        >
          {/* Base spec: single arrow icon indicating swipe direction */}
          <AnimatePresence mode="wait">
            {state === "complete" ? (
              <motion.svg
                key="check"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 25 }}
              >
                <path
                  d="M5 12l5 5L20 7"
                  stroke="var(--background)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            ) : (
              <motion.svg
                key="arrow"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="var(--background)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Particle burst on completion ── */}
        {/* ─── motion/react Animation ─── */}
        <AnimatePresence>
          {state === "complete" && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`particle-${i}`}
                  initial={{
                    opacity: 1,
                    scale: 0,
                    x: trackWidth - TRACK_PADDING - HANDLE_SIZE / 2,
                    y: TRACK_HEIGHT / 2,
                  }}
                  animate={{
                    opacity: 0,
                    scale: 1,
                    x:
                      trackWidth -
                      TRACK_PADDING -
                      HANDLE_SIZE / 2 +
                      Math.cos((i * Math.PI * 2) / 8) * 30,
                    y:
                      TRACK_HEIGHT / 2 +
                      Math.sin((i * Math.PI * 2) / 8) * 30,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                    delay: i * 0.025,
                  }}
                  style={{
                    position: "absolute",
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "var(--foreground)",
                    pointerEvents: "none",
                    zIndex: 1,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </div>

      {/* ── Kudos Count ── */}
      {/* ─── Base-style Tokens (spacing, colors) ─── */}
      <motion.p
        key={kudosCount}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontSize: "13px",
          color: "var(--muted-foreground)",
          fontWeight: 400,
          margin: 0,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {kudosCount} kudos
      </motion.p>
    </div>
  )
}
