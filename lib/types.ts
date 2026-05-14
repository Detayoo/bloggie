// ─────────────────────────────────────────────────────────────
// Shared TypeScript types for the blog
// ─────────────────────────────────────────────────────────────

/** Shape of a row in the `posts` table */
export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  published_at: string
  kudos_count: number
  status: 'draft' | 'published'
}

/** Response shape after incrementing kudos */
export interface KudosResponse {
  kudos_count: number
}
