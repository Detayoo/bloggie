// ─────────────────────────────────────────────────────────────
// usePost — Fetch a single post by slug from Supabase
// ─────────────────────────────────────────────────────────────

"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Post } from "@/lib/types"

interface UsePostReturn {
  post: Post | null
  isLoading: boolean
  error: string | null
}

export function usePost(slug: string): UsePostReturn {
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return

    async function fetchPost() {
      setIsLoading(true)

      // ─── Supabase Query ───
      // Fetch a single post matching the given slug
      const { data, error: err } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", slug)
        .single()

      if (err) {
        setError(err.message)
      } else {
        setPost(data as Post)
      }

      setIsLoading(false)
    }

    fetchPost()
  }, [slug])

  return { post, isLoading, error }
}
