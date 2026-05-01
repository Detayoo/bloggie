"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePosts } from "@/hooks/use-posts"
import { CustomLoader } from "@/components/custom-loader"

export default function HomePage() {
  const { posts, isLoading, error } = usePosts()
  const [activeSubtitle, setActiveSubtitle] = useState(0)
  const subtitles = ["writing", "building", "designing"]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSubtitle((prev) => (prev + 1) % subtitles.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  if (isLoading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", paddingBlock: "var(--space-3xl)" }}>
        <CustomLoader label="Syncing content…" />
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ paddingBlock: "var(--space-3xl)", textAlign: "center" }}>
        <p style={{ color: "var(--muted-foreground)" }}>{error}</p>
      </div>
    )
  }

  const [feature, ...others] = posts

  return (
    <div>
      {/* ── Header ── */}
      <header style={{ marginBottom: "var(--space-3xl)" }}>
        <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "-0.05em", margin: 0 }}>thing.</h1>
        <div style={{ marginTop: "var(--space-sm)", display: "flex", gap: "var(--space-md)", alignItems: "center" }}>
          <div className="t-text-swap" style={{ fontSize: "15px", fontWeight: 500, height: "20px" }}>
            {subtitles.map((text, i) => (
              <span key={text} className={activeSubtitle === i ? "is-visible" : ""}>{text}</span>
            ))}
          </div>
          <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--border)" }} />
          <p style={{ fontSize: "14px", color: "var(--muted-foreground)", margin: 0 }}>design engineer</p>
        </div>
      </header>

      {/* ── Editorial Feed ── */}
      <div style={{ display: "grid", gap: "var(--space-2xl)" }}>
        {/* Feature Post */}
        {feature && <EditorialCard post={feature} featured />}

        {/* Staggered Grid */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
          gap: "var(--space-xl)" 
        }}>
          {others.map((post) => (
            <EditorialCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  )
}

function EditorialCard({ post, featured = false }: { post: any, featured?: boolean }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/post/${post.slug}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="t-resize glass glow-hover"
      style={{
        display: "block",
        padding: featured ? "var(--space-2xl)" : "var(--space-xl)",
        borderRadius: "var(--radius-2xl)",
        border: "1px solid var(--border)",
        textDecoration: "none",
        color: "inherit",
        position: "relative",
        overflow: "hidden",
        minHeight: featured ? "320px" : "240px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <time style={{ 
          fontSize: "11px", 
          fontWeight: 700, 
          textTransform: "uppercase", 
          letterSpacing: "0.1em", 
          color: "var(--muted-foreground)",
          display: "block",
          marginBottom: "var(--space-md)"
        }}>
          {new Date(post.published_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </time>
        <h2 style={{ 
          fontSize: featured ? "32px" : "20px", 
          fontWeight: 800, 
          letterSpacing: "-0.04em", 
          lineHeight: 1.1,
          margin: 0,
          maxWidth: "90%"
        }}>
          {post.title}
        </h2>
        
        {/* Description revealed on hover for non-featured, always visible for featured */}
        <div style={{ 
          marginTop: "var(--space-lg)",
          opacity: featured || isHovered ? 1 : 0,
          transform: featured || isHovered ? "translateY(0)" : "translateY(8px)",
          transition: "all 0.4s var(--ease-out-expo)",
        }}>
          <p style={{ 
            fontSize: "15px", 
            lineHeight: 1.6, 
            color: "var(--muted-foreground)",
            display: "-webkit-box",
            WebkitLineClamp: featured ? 3 : 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            margin: 0
          }}>
            {post.excerpt}
          </p>
        </div>
      </div>

      <div style={{ 
        marginTop: "var(--space-xl)",
        display: "flex", 
        alignItems: "center", 
        gap: "var(--space-sm)",
        fontSize: "13px",
        fontWeight: 700,
        color: isHovered ? "var(--foreground)" : "var(--muted-foreground)",
        transition: "color 0.2s ease"
      }}>
        <span>View archive</span>
        <div className="t-icon-swap" data-state={isHovered ? "b" : "a"}>
          <div className="t-icon" data-icon="a">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div className="t-icon" data-icon="b">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}
