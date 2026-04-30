// ─────────────────────────────────────────────────────────────
// CustomCursor — Cinematic Cursor Follower
// ─────────────────────────────────────────────────────────────
// A high-end, smooth cursor follower built with motion/react.
// Features:
// - Smooth lag-based tracking (spring physics)
// - Hover detection for interactive elements
// - Brand-aligned aesthetic (pink accent)
// ─────────────────────────────────────────────────────────────

"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "motion/react"

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [mounted, setMounted] = useState(false)

  // ─── Mouse Position Tracking ───
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // ─── Spring Physics for Smoothing ───
  // Refined for buttery smoothness
  const ringX = useSpring(mouseX, { stiffness: 100, damping: 20, mass: 0.1 })
  const ringY = useSpring(mouseY, { stiffness: 100, damping: 20, mass: 0.1 })
  
  const dotX = useSpring(mouseX, { stiffness: 400, damping: 30, mass: 0.1 })
  const dotY = useSpring(mouseY, { stiffness: 400, damping: 30, mass: 0.1 })

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = 
        target.closest("a") || 
        target.closest("button") || 
        target.closest("[role='button']") ||
        window.getComputedStyle(target).cursor === "pointer"
      
      setIsHovering(!!isInteractive)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseover", handleMouseOver)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseover", handleMouseOver)
    }
  }, [mouseX, mouseY])

  if (!mounted) return null

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      {/* ── Outer Ring ── */}
      <motion.div
        style={{
          position: "absolute",
          width: isHovering ? 64 : 32,
          height: isHovering ? 64 : 32,
          borderRadius: "50%",
          border: "1px solid rgba(0, 0, 0, 0.4)", // Black ring
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      />

      {/* ── Inner Dot ── */}
      <motion.div
        style={{
          position: "absolute",
          width: isHovering ? 8 : 4,
          height: isHovering ? 8 : 4,
          borderRadius: "50%",
          background: "#000000", // Solid Black
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: 1,
        }}
      />

      {/* ── Global Styles to hide default cursor on interactive items (optional) ── */}
      <style jsx global>{`
        @media (hover: hover) and (pointer: fine) {
          a, button, [role="button"], .ProseMirror {
            cursor: none !important;
          }
          body {
            cursor: none;
          }
        }
      `}</style>
    </div>
  )
}
