// ─────────────────────────────────────────────────────────────
// Post Not Found — /post/[slug]/not-found
// ─────────────────────────────────────────────────────────────

import Link from "next/link"

export default function NotFound() {
  return (
    <div
      style={{
        textAlign: "center",
        paddingBlock: "var(--space-3xl)",
      }}
    >
      <h2 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "var(--space-sm)" }}>Post Not Found</h2>
      <p
        style={{
          fontSize: "15px",
          color: "var(--muted-foreground)",
          marginBottom: "var(--space-lg)",
        }}
      >
        The post you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        style={{
          fontSize: "14px",
          color: "var(--foreground)",
          background: "var(--muted)",
          padding: "var(--space-sm) var(--space-md)",
          borderRadius: "var(--radius-lg)",
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        ← Back to home
      </Link>
    </div>
  )
}
