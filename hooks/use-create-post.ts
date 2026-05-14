// ─────────────────────────────────────────────────────────────
// useCreatePost — Insert a new post into Supabase
// ─────────────────────────────────────────────────────────────
// Used by the /write page to publish new blog posts.
//
// ─── Supabase Query ───
// Inserts into the posts table with auto-generated id and timestamp.
//
// ─── use-sound Integration ───
// Plays success sound on publish via useAppSound.
// ─────────────────────────────────────────────────────────────

"use client"

import { useState, useCallback } from "react"
import { supabase } from "@/lib/supabase"
import { useAppSound } from "@/hooks/use-app-sound"

interface CreatePostInput {
  title: string
  slug: string
  excerpt: string
  content: string
  status?: 'draft' | 'published'
}

interface UseCreatePostReturn {
  isPublishing: boolean
  error: string | null
  publishPost: (input: CreatePostInput) => Promise<boolean>
}

export function useCreatePost(): UseCreatePostReturn {
  const [isPublishing, setIsPublishing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // ─── use-sound Integration ───
  const { play: playSuccess } = useAppSound("success")

  const publishPost = useCallback(
    async (input: CreatePostInput): Promise<boolean> => {
      setIsPublishing(true)
      setError(null)

      // ─── Supabase Query ───
      const { error: err } = await supabase.from("posts").insert({
        title: input.title,
        slug: input.slug,
        excerpt: input.excerpt,
        content: input.content,
        published_at: new Date().toISOString(),
        kudos_count: 0,
        status: input.status || 'published',
      })

      if (err) {
        setError(err.message)
        setIsPublishing(false)
        return false
      }

      playSuccess()
      setIsPublishing(false)
      return true
    },
    [playSuccess]
  )

  return { isPublishing, error, publishPost }
}
