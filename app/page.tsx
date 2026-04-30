// ─────────────────────────────────────────────────────────────
// Homepage — Post List
// ─────────────────────────────────────────────────────────────
// Fetches all posts from Supabase and renders them as a minimal
// list with staggered fade-in animations.
//
// ─── Supabase Query ───
// Data is fetched via the usePosts() hook.
//
// ─── motion/react Animation ───
// Each post item staggers in with fade + slide-up.
//
// ─── Base-style Tokens (spacing, colors) ───
// Typography, spacing, and colors all derive from the design
// token system in globals.css.
// ─────────────────────────────────────────────────────────────

"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { usePosts } from "@/hooks/use-posts"
import { CustomLoader } from "@/components/custom-loader"

export default function HomePage() {
  // ─── Supabase Query ───
  const { posts, isLoading, error } = usePosts()

  return (
    <div>
      {/* ── Header ── */}
      {/* ─── Base-style Tokens (spacing, colors) ─── */}
      {/* ─── motion/react Animation ─── */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          marginBottom: "var(--space-2xl)",
        }}
      >
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          tayo adedigba
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted-foreground)",
            marginTop: "var(--space-xs)",
            lineHeight: 1.5,
          }}
        >
          a design engineer&apos;s notebook
        </p>
      </motion.header>

      {/* ── Loading State ── */}
      {isLoading && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            paddingBlock: "var(--space-3xl)",
          }}
        >
          <CustomLoader label="Loading posts…" />
        </div>
      )}

      {/* ── Error State ── */}
      {error && (
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted-foreground)",
            textAlign: "center",
            paddingBlock: "var(--space-xl)",
          }}
        >
          Could not load posts.
        </p>
      )}

      {/* ── Empty State ── */}
      {!isLoading && !error && posts.length === 0 && (
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted-foreground)",
            textAlign: "center",
            paddingBlock: "var(--space-xl)",
          }}
        >
          No posts yet — check back soon.
        </p>
      )}

      {/* ── Post List ── */}
      {!isLoading && posts.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}
        >
          {posts.map((post, i) => (
            // ─── motion/react Animation ───
            // Staggered fade-in for each post item
            <motion.li
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
                delay: i * 0.06,
              }}
            >
              <Link
                href={`/post/${post.slug}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "var(--space-md)",
                  padding: "var(--space-md) var(--space-sm)",
                  borderRadius: "var(--radius-lg)",
                  textDecoration: "none",
                  color: "inherit",
                  transition:
                    "background var(--duration-fast) var(--ease-out-expo)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--muted)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent"
                }}
              >
                {/* ─── Base-style Tokens (spacing, colors) ─── */}
                <div style={{ minWidth: 0 }}>
                  <span
                    style={{
                      fontSize: "15px",
                      fontWeight: 500,
                      display: "block",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {post.title}
                  </span>
                  {post.excerpt && (
                    <span
                      style={{
                        fontSize: "13px",
                        color: "var(--muted-foreground)",
                        display: "block",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        marginTop: "2px",
                      }}
                    >
                      {post.excerpt}
                    </span>
                  )}
                </div>
                <time
                  dateTime={post.published_at}
                  style={{
                    fontSize: "12px",
                    color: "var(--muted-foreground)",
                    whiteSpace: "nowrap",
                    fontVariantNumeric: "tabular-nums",
                    flexShrink: 0,
                  }}
                >
                  {new Date(post.published_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </Link>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  )
}
