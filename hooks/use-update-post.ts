// ─────────────────────────────────────────────────────────────
// useUpdatePost — Update an existing post in Supabase
// ─────────────────────────────────────────────────────────────

"use client"

import { useState, useCallback } from "react"
import { supabase } from "@/lib/supabase"
import { useAppSound } from "@/hooks/use-app-sound"

interface UpdatePostInput {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  status: 'draft' | 'published'
}

interface UseUpdatePostReturn {
  isUpdating: boolean
  error: string | null
  updatePost: (input: UpdatePostInput) => Promise<boolean>
}

export function useUpdatePost(): UseUpdatePostReturn {
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { play: playSuccess } = useAppSound("success")

  const updatePost = useCallback(
    async (input: UpdatePostInput): Promise<boolean> => {
      setIsUpdating(true)
      setError(null)

      const { error: err } = await supabase
        .from("posts")
        .update({
          title: input.title,
          slug: input.slug,
          excerpt: input.excerpt,
          content: input.content,
          status: input.status,
          // We don't update published_at here, usually that's set on first publish
        })
        .eq("id", input.id)

      if (err) {
        setError(err.message)
        setIsUpdating(false)
        return false
      }

      playSuccess()
      setIsUpdating(false)
      return true
    },
    [playSuccess]
  )

  return { isUpdating, error, updatePost }
}
