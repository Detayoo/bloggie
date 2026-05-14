"use client"

import { useState, useCallback, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "motion/react"
import { PostEditor } from "@/components/post-editor"
import { CustomLoader } from "@/components/custom-loader"
import { useCreatePost } from "@/hooks/use-create-post"
import { useUpdatePost } from "@/hooks/use-update-post"
import { usePost } from "@/hooks/use-post"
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

function WritePageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const editSlug = searchParams.get("slug")

  const { isPublishing, error: createError, publishPost } = useCreatePost()
  const { isUpdating, error: updateError, updatePost } = useUpdatePost()
  const { post, isLoading: isFetching } = usePost(editSlug || "")

  const [title, setTitle] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [slug, setSlug] = useState("")
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)

  // Populate state when editing an existing post
  useEffect(() => {
    if (post && !isInitialized) {
      setTitle(post.title)
      setExcerpt(post.excerpt)
      setContent(post.content)
      setSlug(post.slug)
      setIsInitialized(true)
    }
  }, [post, isInitialized])

  // Auto-generate slug from title (unless user manually edited it)
  const handleTitleChange = useCallback(
    (value: string) => {
      setTitle(value)
      if (!slugManuallyEdited && !editSlug) {
        setSlug(slugify(value))
      }
    },
    [slugManuallyEdited, editSlug]
  )

  const handleSlugChange = useCallback((value: string) => {
    setSlugManuallyEdited(true)
    setSlug(slugify(value))
  }, [])

  const handleSave = useCallback(
    async (status: "published" | "draft") => {
      if (!title.trim() || !content.trim()) return

      const payload = {
        title: title.trim(),
        slug: slug || slugify(title),
        excerpt: excerpt.trim(),
        content,
        status,
      }

      let success = false
      if (post?.id) {
        success = await updatePost({ ...payload, id: post.id })
      } else {
        success = await publishPost(payload)
      }

      if (success) {
        router.push("/")
        router.refresh()
      }
    },
    [title, slug, excerpt, content, post, publishPost, updatePost, router]
  )

  const error = createError || updateError
  const isPending = isPublishing || isUpdating

  // Shared input styles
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

  if (editSlug && isFetching) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "var(--space-3xl)" }}>
        <CustomLoader label="Loading post..." />
      </div>
    )
  }

  return (
    <div>
      {/* ── Header ── */}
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
            {post ? "Edit post" : "New post"}
          </h1>
        </div>
      </motion.header>

      {/* ── Form Fields ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
        {/* Title */}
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
          {/* Use key to force re-mount when post is loaded */}
          <PostEditor key={isInitialized ? "loaded" : "new"} onChange={setContent} initialContent={content} />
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

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          style={{ 
            paddingTop: "var(--space-sm)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--space-md)"
          }}
        >
          <button
            type="button"
            onClick={() => handleSave("draft")}
            disabled={isPending || !title.trim() || !content.trim()}
            style={{
              height: 48,
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border)",
              background: "var(--card)",
              color: "var(--foreground)",
              fontSize: "15px",
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: isPending || !title.trim() || !content.trim() ? "not-allowed" : "pointer",
              transition: "all var(--duration-fast) var(--ease-out-expo)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: !title.trim() || !content.trim() ? 0.5 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isPending && title.trim() && content.trim()) {
                e.currentTarget.style.background = "var(--muted)"
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--card)"
            }}
          >
            Save as Draft
          </button>

          <button
            type="button"
            onClick={() => handleSave("published")}
            disabled={isPending || !title.trim() || !content.trim()}
            style={{
              height: 48,
              borderRadius: "var(--radius-lg)",
              border: "none",
              background: !title.trim() || !content.trim() ? "var(--muted)" : "var(--foreground)",
              color: !title.trim() || !content.trim() ? "var(--muted-foreground)" : "var(--background)",
              fontSize: "15px",
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: isPending || !title.trim() || !content.trim() ? "not-allowed" : "pointer",
              transition: "all var(--duration-fast) var(--ease-out-expo)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {isPending ? (
              <CustomLoader size="sm" label={post ? "Updating…" : "Publishing…"} />
            ) : (
              post ? "Update Post" : "Publish"
            )}
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default function WritePage() {
  return (
    <Suspense fallback={<CustomLoader label="Preparing editor..." />}>
      <WritePageContent />
    </Suspense>
  )
}
