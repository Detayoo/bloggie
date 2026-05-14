// ─────────────────────────────────────────────────────────────
// Root Template — Page Side-by-Side Transitions
// ─────────────────────────────────────────────────────────────
// Implements the cinematic 'page-side-by-side' transition from 
// transitions-dev. Pages slide and blur as you navigate.
// ─────────────────────────────────────────────────────────────

"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [pageId, setPageId] = useState("1")
  const [isMounting, setIsMounting] = useState(true)

  useEffect(() => {
    // Determine page ID based on route depth
    // Home = 1, Post = 2
    const id = pathname === "/" ? "1" : "2"
    setPageId(id)
    
    // Trigger entrance
    setIsMounting(false)
  }, [pathname])

  // Bypass transitions for the editor to ensure fullscreen stability
  if (pathname === "/editor") {
    return <>{children}</>
  }

  return (
    <div 
      className="t-page-slide" 
      data-page={pageId}
      style={{ 
        width: "100%", 
        minHeight: "100%",
        "--page-slide-distance": "8px",
        "--page-slide-dur": "250ms",
        "--page-fade-dur": "200ms",
        "--page-blur": "2px",
        "--page-exit-enabled": "1",
        "--page-stagger": "0ms"
      } as any}
    >
      <div className="t-page" data-page-id={pageId}>
        {children}
      </div>
    </div>
  )
}
