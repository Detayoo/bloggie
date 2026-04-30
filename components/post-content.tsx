// ─────────────────────────────────────────────────────────────
// PostContent — Client Component
// ─────────────────────────────────────────────────────────────
// Handles all interactive elements of the post detail page:
// - Motion animations
// - Kudos swiping and backend recording
// - Celebration confetti
// ─────────────────────────────────────────────────────────────

"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { useKudos } from "@/hooks/use-kudos"
import { SwipeToKudos } from "@/components/swipe-to-kudos"
import { CustomLoader } from "@/components/custom-loader"
import Confetti from "react-confetti"
import { useWindowSize } from "react-use"
import { Post } from "@/lib/types"

interface PostContentProps {
  post: Post
}

export function PostContent({ post }: PostContentProps) {
  const { width, height } = useWindowSize()
  const [showConfetti, setShowConfetti] = useState(false)

  // ─── Kudos Hook ───
  const {
    kudosCount,
    isSubmitting,
    submitKudos,
  } = useKudos(post.id, post.kudos_count)

  // Trigger celebration
  const handleKudosSuccess = async () => {
    await submitKudos()
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  return (
    // ─── motion/react Animation ───
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* ── Back Link — Uber inbox style ── */}
      <Link
        href="/"
        aria-label="Back to posts"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 40,
          height: 40,
          marginLeft: -8,
          marginBottom: "var(--space-md)",
          borderRadius: "var(--radius-lg)",
          color: "var(--foreground)",
          textDecoration: "none",
          transition: "background var(--duration-fast) var(--ease-out-expo)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--muted)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent"
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="currentColor"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </Link>

      {/* ── Post Header ── */}
      <header style={{ marginBottom: "var(--space-xl)" }}>
        <h1
          style={{
            fontSize: "26px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.25,
            margin: 0,
          }}
        >
          {post.title}
        </h1>
        <time
          dateTime={post.published_at}
          style={{
            display: "block",
            fontSize: "13px",
            color: "var(--muted-foreground)",
            marginTop: "var(--space-sm)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {new Date(post.published_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </header>

      {/* ── Post Content ── */}
      <div
        style={{
          fontSize: "15px",
          lineHeight: 1.75,
          color: "var(--foreground)",
          letterSpacing: "0.005em",
        }}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* ── Divider ── */}
      <hr
        style={{
          border: "none",
          borderTop: "1px solid var(--border)",
          marginBlock: "var(--space-2xl)",
        }}
      />

      {/* ── SwipeToKudos ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.2,
        }}
      >
        <SwipeToKudos
          kudosCount={kudosCount}
          isSubmitting={isSubmitting}
          onSwipeComplete={handleKudosSuccess}
        />
      </motion.div>

      {/* ── Celebration Confetti ── */}
      {showConfetti && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 100 }}>
          <Confetti
            width={width}
            height={height}
            recycle={false}
            numberOfPieces={400}
            gravity={0.15}
            initialVelocityY={20}
            colors={["#FF0080", "#FFFFFF", "#000000", "#FFD700"]}
          />
        </div>
      )}
    </motion.article>
  )
}
