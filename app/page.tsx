"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { usePosts } from "@/hooks/use-posts"
import { useAdmin } from "@/hooks/use-admin"
import { CustomLoader } from "@/components/custom-loader"

export default function HomePage() {
  const { posts, isLoading, error } = usePosts()
  const { isAdmin } = useAdmin()
  const [activeSubtitle, setActiveSubtitle] = useState(0)
  const [activeTab, setActiveTab] = useState<"published" | "draft">("published")
  
  const subtitles = ["writing", "building", "designing"]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSubtitle((prev) => (prev + 1) % subtitles.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const filteredPosts = useMemo(() => {
    if (!posts) return []
    // If not admin, only show published
    if (!isAdmin) return posts.filter(p => p.status === 'published')
    // If admin, filter by active tab
    return posts.filter(p => p.status === activeTab)
  }, [posts, isAdmin, activeTab])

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
        <p style={{ color: "var(--muted-foreground)" }}>{error?.toLowerCase()?.includes("typeerror") ? "No posts found" : error}</p>
      </div>
    )
  }

  const [feature, ...others] = filteredPosts

  return (
    <div>
      {/* ── Header ── */}
      <header style={{ marginBottom: "var(--space-3xl)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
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
        </div>

        {/* Admin Mode Indicator */}
        {isAdmin && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              padding: "4px 10px",
              background: "var(--foreground)",
              color: "var(--background)",
              borderRadius: "20px",
              fontSize: "11px",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.05em"
            }}
          >
            Admin
          </motion.div>
        )}
      </header>

      {/* ── Tabs (Admin Only) ── */}
      <AnimatePresence>
        {isAdmin && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{ 
              marginBottom: "var(--space-2xl)",
              display: "flex",
              background: "var(--muted)",
              padding: "4px",
              borderRadius: "var(--radius-lg)",
              width: "fit-content"
            }}
          >
            {(["published", "draft"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "calc(var(--radius-lg) - 2px)",
                  border: "none",
                  background: "transparent",
                  color: activeTab === tab ? "var(--foreground)" : "var(--muted-foreground)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  position: "relative",
                  transition: "color 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="active-tab"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "var(--card)",
                      borderRadius: "inherit",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                      zIndex: 0
                    }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span style={{ position: "relative", zIndex: 1, textTransform: "capitalize" }}>
                  {tab === "published" ? "Self" : "Drafts"}
                </span>
                {tab === "draft" && (
                  <span style={{ 
                    position: "relative", 
                    zIndex: 1,
                    background: "var(--muted-foreground)",
                    color: "var(--background)",
                    fontSize: "10px",
                    padding: "0 5px",
                    borderRadius: "10px",
                    minWidth: "16px",
                    textAlign: "center"
                  }}>
                    {posts.filter(p => p.status === 'draft').length}
                  </span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Editorial Feed ── */}
      <div style={{ display: "grid", gap: "var(--space-2xl)" }}>
        {filteredPosts.length === 0 ? (
          <div style={{ paddingBlock: "var(--space-3xl)", textAlign: "center", border: "1px dashed var(--border)", borderRadius: "var(--radius-2xl)" }}>
            <p style={{ color: "var(--muted-foreground)", fontSize: "14px" }}>No {activeTab} posts yet.</p>
            {isAdmin && <Link href="/write" style={{ color: "var(--foreground)", fontSize: "14px", fontWeight: 600, textDecoration: "none", marginTop: "var(--space-md)", display: "block" }}>Write something new</Link>}
          </div>
        ) : (
          <>
            {/* Feature Post */}
            {feature && <EditorialCard post={feature} featured isAdmin={isAdmin} />}

            {/* Staggered Grid */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
              gap: "var(--space-xl)" 
            }}>
              {others.map((post) => (
                <EditorialCard key={post.id} post={post} isAdmin={isAdmin} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function EditorialCard({ post, featured = false, isAdmin = false }: { post: any, featured?: boolean, isAdmin?: boolean }) {
  const [isHovered, setIsHovered] = useState(false)
  const isDraft = post.status === 'draft'

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="t-resize glass glow-hover"
      style={{
        position: "relative",
        padding: featured ? "var(--space-2xl)" : "var(--space-xl)",
        borderRadius: "var(--radius-2xl)",
        border: "1px solid var(--border)",
        color: "inherit",
        minHeight: featured ? "320px" : "240px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "transform var(--duration-fast) var(--ease-out-expo)",
      }}
    >
      {/* Primary Link Overlay */}
      <Link
        href={isDraft ? `/write?slug=${post.slug}` : `/post/${post.slug}`}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          borderRadius: "inherit",
        }}
        aria-label={post.title}
      />

      {/* Content Layer */}
      <div style={{ position: "relative", zIndex: 2, pointerEvents: "none", display: "flex", flexDirection: "column", height: "100%", flex: 1, justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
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

            {isAdmin && (
              <Link 
                href={`/write?slug=${post.slug}`}
                style={{
                  pointerEvents: "auto",
                  opacity: isHovered ? 1 : 0,
                  transform: isHovered ? "translateY(0)" : "translateY(-4px)",
                  transition: "all 0.3s ease",
                  color: "var(--muted-foreground)",
                  padding: "4px",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center"
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = "var(--foreground)"}
                onMouseLeave={(e) => e.currentTarget.style.color = "var(--muted-foreground)"}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </Link>
            )}
          </div>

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
          <span>{isDraft ? "Edit draft" : "View archive"}</span>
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
      </div>
    </div>
  )
}
