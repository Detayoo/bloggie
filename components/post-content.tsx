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
    <article>
      {/* ── Back Link — Glass Circle ── */}
      <Link
        href="/"
        aria-label="Back to home"
        className="glass glow-hover"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 44,
          height: 44,
          marginLeft: -10,
          marginBottom: "var(--space-xl)",
          borderRadius: "50%",
          color: "var(--foreground)",
          textDecoration: "none",
          border: "1px solid var(--border)",
          transition: "all var(--duration-normal) var(--ease-out-expo)",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="currentColor"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </Link>

      {/* ── Post Header ── */}
      <header style={{ marginBottom: "var(--space-2xl)" }}>
        <time
          dateTime={post.published_at}
          style={{
            display: "block",
            fontSize: "12px",
            fontWeight: 700,
            color: "var(--accent-warm)",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            marginBottom: "var(--space-sm)",
          }}
        >
          {new Date(post.published_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <h1
          className="text-gradient"
          style={{
            fontSize: "36px",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          {post.title}
        </h1>
      </header>

      {/* ── Post Content — Glass Body ── */}
      <div 
        className="post-body glass" 
        style={{
          padding: "var(--space-xl)",
          borderRadius: "var(--radius-2xl)",
          border: "1px solid var(--border)",
          marginBottom: "var(--space-2xl)",
        }}
        dangerouslySetInnerHTML={{ __html: post.content }} 
      />

      <style jsx>{`
        .post-body :global(p) {
          margin: 0 0 1.25em 0;
        }
        .post-body :global(h2) {
          display: block;
          font-size: 22px !important;
          font-weight: 700 !important;
          letter-spacing: -0.03em;
          margin: 1.8em 0 0.6em 0 !important;
          line-height: 1.2;
        }
        .post-body :global(h3) {
          display: block;
          font-size: 18px !important;
          font-weight: 600 !important;
          letter-spacing: -0.02em;
          margin: 1.5em 0 0.5em 0 !important;
          line-height: 1.3;
        }
        .post-body :global(ul), .post-body :global(ol) {
          padding-left: 1.5em;
          margin: 0 0 1.25em 0;
          list-style: disc;
        }
        .post-body :global(ol) {
          list-style: decimal;
        }
        .post-body :global(blockquote) {
          border-left: 3px solid var(--border);
          padding-left: var(--space-md);
          margin: 1.5em 0;
          color: var(--muted-foreground);
          font-style: italic;
        }
        .post-body :global(code) {
          background: var(--muted);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.9em;
        }
        .post-body :global(pre) {
          background: var(--muted);
          padding: var(--space-md);
          border-radius: var(--radius-md);
          overflow-x: auto;
          margin: 1.5em 0;
        }
      `}</style>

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
    </article>
  )
}
