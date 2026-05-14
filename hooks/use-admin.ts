// ─────────────────────────────────────────────────────────────
// useAdmin — Manage Admin Mode state and keyboard shortcut
// ─────────────────────────────────────────────────────────────

"use client"

import { useState, useEffect } from "react"

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("bloggie_admin")
    if (stored === "true") {
      setIsAdmin(true)
    }
    setMounted(true)
  }, [])

  // Persist to localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("bloggie_admin", isAdmin.toString())
    }
  }, [isAdmin, mounted])

  // Keyboard shortcut: cmd + shift + a
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault()
        setIsAdmin((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return { isAdmin: mounted ? isAdmin : false, setIsAdmin }
}
