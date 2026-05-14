// ─────────────────────────────────────────────────────────────
// usePosts — Fetch all published posts from Supabase
// ─────────────────────────────────────────────────────────────

"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import type { Post } from "@/lib/types"

interface UsePostsReturn {
  posts: Post[]
  isLoading: boolean
  error: string | null
}

export function usePosts(): UsePostsReturn {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchPosts() {
      setIsLoading(true)

      // ─── Supabase Query ───
      // Fetch all posts, ordered newest-first by published_at
      const { data, error: err } = await supabase
        .from("posts")
        .select("id, title, slug, excerpt, published_at, kudos_count, status")
        .order("published_at", { ascending: false })

      if (err) {
        setError(err.message)
      } else {
        setPosts((data as Post[]) ?? [])
      }

      setIsLoading(false)
    }

    fetchPosts()
  }, [])

  return { posts, isLoading, error }
}
