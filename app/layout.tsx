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
import { Analytics } from "@vercel/analytics/react"

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL 
    ? process.env.NEXT_PUBLIC_APP_URL 
    : process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : "https://things.adedigba.online"
  ),
  title: {
    default: "tayo adedigba — design engineer notebook",
    template: "%s | tayo adedigba",
  },
  description:
    "a design engineer's notebook. thoughts on motion, high-end UI, and building software that feels alive.",
  keywords: ["design engineer", "portfolio", "motion design", "next.js", "frontend engineering", "ui engineer"],
  authors: [{ name: "tayo adedigba" }],
  creator: "tayo adedigba",
  openGraph: {
    title: "tayo adedigba",
    description: "a design engineer's notebook",
    siteName: "tayo adedigba",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "tayo adedigba",
    description: "a design engineer's notebook",
    creator: "@detayoo",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/favicon/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  manifest: "/favicon/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
