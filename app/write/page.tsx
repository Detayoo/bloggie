// ─────────────────────────────────────────────────────────────
// Write Page — /write
// ─────────────────────────────────────────────────────────────
// A clean post-creation form with a WYSIWYG editor.
// Auto-generates slug from title. Publishes to Supabase.
//
// ─── Supabase Query ───
// Uses the useCreatePost() hook to insert into the posts table.
//
// ─── motion/react Animation ───
// Page-enter animation and field stagger.
//
// ─── Base-style Tokens (spacing, colors) ───
// All typography, spacing, and colors use the design token system.
// ─────────────────────────────────────────────────────────────

"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "motion/react"
import { PostEditor } from "@/components/post-editor"
import { CustomLoader } from "@/components/custom-loader"
import { useCreatePost } from "@/hooks/use-create-post"
import Link from "next/link"

/** Convert a title string to a URL-safe slug */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export default function WritePage() {
  const router = useRouter()
  const { isPublishing, error, publishPost } = useCreatePost()

  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [slug, setSlug] = useState("")
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)

  // Auto-generate slug from title (unless user manually edited it)
  const handleTitleChange = useCallback(
    (value: string) => {
      setTitle(value)
      if (!slugManuallyEdited) {
        setSlug(slugify(value))
      }
    },
    [slugManuallyEdited]
  )

  const handleSlugChange = useCallback((value: string) => {
    setSlugManuallyEdited(true)
    setSlug(slugify(value))
  }, [])

  const handlePublish = useCallback(async () => {
    if (!title.trim() || !content.trim()) return

    const success = await publishPost({
      title: title.trim(),
      slug: slug || slugify(title),
      excerpt: excerpt.trim(),
      content,
    })

    if (success) {
      router.push("/")
    }
  }, [title, slug, excerpt, content, publishPost, router])

  // Shared input styles
  // ─── Base-style Tokens (spacing, colors) ───
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "var(--space-sm) var(--space-md)",
    fontSize: "14px",
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-lg)",
    color: "var(--foreground)",
    outline: "none",
    transition: "border-color var(--duration-fast) var(--ease-out-expo)",
    fontFamily: "inherit",
  }

  return (
    <div>
      {/* ── Header ── */}
      {/* ─── motion/react Animation ─── */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "var(--space-xl)",
        }}
      >
        <div>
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
          <h1
            style={{
              fontSize: "24px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              margin: "var(--space-xs) 0 0",
            }}
          >
            New post
          </h1>
        </div>
      </motion.header>

      {/* ── Form Fields ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
        {/* Title */}
        {/* ─── motion/react Animation ─── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        >
          <label
            htmlFor="post-title"
            style={{
              display: "block",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--muted-foreground)",
              marginBottom: "var(--space-xs)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Title
          </label>
          <input
            id="post-title"
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="On Motion and Meaning"
            style={{
              ...inputStyle,
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              padding: "var(--space-md)",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--foreground)"
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--border)"
            }}
          />
        </motion.div>

        {/* Slug */}
        {/* ─── motion/react Animation ─── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <label
            htmlFor="post-slug"
            style={{
              display: "block",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--muted-foreground)",
              marginBottom: "var(--space-xs)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Slug
          </label>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: "var(--space-md)",
                top: "50%",
                transform: "translateY(-50%)",
                fontSize: "13px",
                color: "var(--muted-foreground)",
                pointerEvents: "none",
                fontFamily: "var(--font-mono, monospace)",
              }}
            >
              /post/
            </span>
            <input
              id="post-slug"
              type="text"
              value={slug}
              onChange={(e) => handleSlugChange(e.target.value)}
              placeholder="on-motion-and-meaning"
              style={{
                ...inputStyle,
                paddingLeft: "72px",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "13px",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "var(--foreground)"
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--border)"
              }}
            />
          </div>
        </motion.div>

        {/* Excerpt */}
        {/* ─── motion/react Animation ─── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <label
            htmlFor="post-excerpt"
            style={{
              display: "block",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--muted-foreground)",
              marginBottom: "var(--space-xs)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Excerpt
          </label>
          <textarea
            id="post-excerpt"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="A short summary that shows on the homepage…"
            rows={2}
            style={{
              ...inputStyle,
              resize: "vertical",
              lineHeight: 1.5,
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--foreground)"
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--border)"
            }}
          />
        </motion.div>

        {/* Content — WYSIWYG Editor */}
        {/* ─── motion/react Animation ─── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <label
            style={{
              display: "block",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--muted-foreground)",
              marginBottom: "var(--space-xs)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Content
          </label>
          <PostEditor onChange={setContent} />
        </motion.div>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{
                fontSize: "13px",
                color: "var(--destructive)",
                margin: 0,
              }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Publish Button */}
        {/* ─── motion/react Animation ─── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          style={{ paddingTop: "var(--space-sm)" }}
        >
          <button
            type="button"
            onClick={handlePublish}
            disabled={isPublishing || !title.trim() || !content.trim()}
            style={{
              width: "100%",
              height: 48,
              borderRadius: "var(--radius-lg)",
              border: "none",
              background: !title.trim() || !content.trim()
                ? "var(--muted)"
                : "var(--foreground)",
              color: !title.trim() || !content.trim()
                ? "var(--muted-foreground)"
                : "var(--background)",
              fontSize: "15px",
              fontWeight: 600,
              fontFamily: "inherit",
              cursor:
                isPublishing || !title.trim() || !content.trim()
                  ? "not-allowed"
                  : "pointer",
              transition:
                "background var(--duration-fast) var(--ease-out-expo), transform var(--duration-fast) var(--ease-out-expo)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "var(--space-sm)",
            }}
            onMouseDown={(e) => {
              if (!isPublishing && title.trim() && content.trim()) {
                e.currentTarget.style.transform = "scale(0.98)"
              }
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = "scale(1)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)"
            }}
          >
            {isPublishing ? (
              <CustomLoader size="sm" label="Publishing…" />
            ) : (
              "Publish"
            )}
          </button>
        </motion.div>
      </div>
    </div>
  )
}
