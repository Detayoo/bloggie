// ─────────────────────────────────────────────────────────────
// useKudos — Increment kudos on a post via Supabase
// ─────────────────────────────────────────────────────────────
// Plays a sound on successful submission via useAppSound.
//
// ─── use-sound Integration ───
// Uses the centralized useAppSound hook for the success sound.
//
// ─── Supabase Query ───
// Uses an RPC-style update: reads the latest count and increments.
// ─────────────────────────────────────────────────────────────

"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { supabase } from "@/lib/supabase"
import { useAppSound } from "@/hooks/use-app-sound"

interface UseKudosReturn {
  kudosCount: number
  isSubmitting: boolean
  submitKudos: () => Promise<void>
}

export function useKudos(
  postId: string,
  initialCount: number = 0
): UseKudosReturn {
  const [kudosCount, setKudosCount] = useState(initialCount)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const hasInitialized = useRef(false)

  // Sync kudosCount when initialCount changes (i.e. post data loads)
  useEffect(() => {
    if (initialCount > 0 && !hasInitialized.current) {
      setKudosCount(initialCount)
      hasInitialized.current = true
    }
  }, [initialCount])

  // ─── use-sound Integration ───
  const { play: playSuccess } = useAppSound("kudos")

  const submitKudos = useCallback(async () => {
    if (isSubmitting || !postId) return
    setIsSubmitting(true)

    // ─── Supabase Query ───
    // Optimistic update — increment locally first
    const newCount = kudosCount + 1
    setKudosCount(newCount)

    const { error } = await supabase
      .from("posts")
      .update({ kudos_count: newCount })
      .eq("id", postId)

    if (error) {
      // Roll back on failure
      setKudosCount((prev) => prev - 1)
    } else {
      // ─── use-sound Integration ───
      playSuccess()
    }

    setIsSubmitting(false)
  }, [isSubmitting, kudosCount, postId, playSuccess])

  return { kudosCount, isSubmitting, submitKudos }
}
