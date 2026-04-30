// ─────────────────────────────────────────────────────────────
// Post Detail Page — /post/[slug]
// ─────────────────────────────────────────────────────────────
// Fetches a single post by slug from Supabase and renders the
// full content with a SwipeToKudos button at the bottom.
//
// ─── Supabase Query ───
// Data is fetched via the usePost(slug) hook.
// Kudos are managed via the useKudos(postId) hook.
//
// ─── motion/react Animation ───
// Page-enter animation and content reveal.
//
// ─── Base-style Tokens (spacing, colors) ───
// All typography and spacing uses the design token system.
// ─────────────────────────────────────────────────────────────

"use client"

import { use } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { usePost } from "@/hooks/use-post"
import { useKudos } from "@/hooks/use-kudos"
import { CustomLoader } from "@/components/custom-loader"
import { SwipeToKudos } from "@/components/swipe-to-kudos"
import { supabase } from "@/lib/supabase"
import type { Metadata } from "next"
import { useState, useEffect } from "react"
import Confetti from "react-confetti"
import { useWindowSize } from "react-use"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { data: post } = await supabase
    .from("posts")
    .select("title, excerpt")
    .eq("slug", slug)
    .single()

  if (!post) return { title: "Post Not Found" }

  return {
    title: `${post.title} — bloggie`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
    twitter: {
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const { width, height } = useWindowSize()
  const [showConfetti, setShowConfetti] = useState(false)

  // ─── Supabase Query ───
  const { post, isLoading, error } = usePost(slug)

  // ─── Supabase Query ───
  // Kudos hook — initialized with the post's current count once loaded
  const {
    kudosCount,
    isSubmitting,
    submitKudos,
  } = useKudos(post?.id ?? "", post?.kudos_count ?? 0)

  // Trigger celebration
  const handleKudosSuccess = async () => {
    await submitKudos()
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  // ── Loading State ──
  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60dvh",
        }}
      >
        <CustomLoader label="Loading post…" />
      </div>
    )
  }

  // ── Error / Not Found ──
  if (error || !post) {
    return (
      // ─── motion/react Animation ───
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          textAlign: "center",
          paddingBlock: "var(--space-3xl)",
        }}
      >
        <p
          style={{
            fontSize: "15px",
            color: "var(--muted-foreground)",
            marginBottom: "var(--space-lg)",
          }}
        >
          {error ? "Something went wrong." : "Post not found."}
        </p>
        <Link
          href="/"
          style={{
            fontSize: "14px",
            color: "var(--accent-warm)",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          ← Back to posts
        </Link>
      </motion.div>
    )
  }

  return (
    // ─── motion/react Animation ───
    // Page-enter: content fades + slides up
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* ── Back Link — Uber inbox style: standalone arrow icon ── */}
      {/* ─── Base-style Tokens (spacing, colors) ─── */}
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
      {/* ─── Base-style Tokens (spacing, colors) ─── */}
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
      {/* ─── Base-style Tokens (spacing, colors) ─── */}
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
      {/* ─── motion/react Animation ─── */}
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
