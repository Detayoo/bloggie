// ─────────────────────────────────────────────────────────────
// Root Layout
// ─────────────────────────────────────────────────────────────
// Enforces a 600px max-width on desktop and full-width on mobile.
//
// ─── Base-style Tokens (spacing, colors) ───
// Uses --content-max-width and --content-padding from globals.css.
//
// ─── Uber Move Typography ───
// Uber Move Text is loaded via CSS @font-face in globals.css,
// applied through Tailwind's --font-sans variable.
// ─────────────────────────────────────────────────────────────

import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  title: "bloggie — a design engineer's notebook",
  description:
    "Thoughts on design engineering, motion, and building things that feel good.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="antialiased font-sans">
      <body>
        <ThemeProvider>
          {/* ─── Base-style Tokens (spacing, colors) ───
              Content wrapper: max 600px centered on desktop, full-width on mobile */}
          <main
            style={{
              maxWidth: "var(--content-max-width)",
              width: "100%",
              marginInline: "auto",
              paddingInline: "var(--content-padding)",
              paddingBlock: "var(--space-2xl)",
              minHeight: "100dvh",
            }}
          >
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
