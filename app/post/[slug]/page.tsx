// ─────────────────────────────────────────────────────────────
// Post Detail Page — /post/[slug]
// ─────────────────────────────────────────────────────────────
// This is a Server Component that handles metadata generation
// and data fetching. It renders the interactive PostContent
// client component.
//
// ─── Supabase Query ───
// Data is fetched directly on the server for speed and SEO.
// ─────────────────────────────────────────────────────────────

import { supabase } from "@/lib/supabase"
import type { Metadata } from "next"
import { PostContent } from "@/components/post-content"
import Link from "next/link"
import { notFound } from "next/navigation"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { data: post } = await supabase
    .from("posts")
    .select("title, excerpt")
    .eq("slug", slug)
    .single()

  if (!post) return { title: "Post Not Found" }

  return {
    title: `${post.title} — tayo adedigba`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
    twitter: {
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  // ─── Supabase Query (Server Side) ───
  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error || !post) {
    return notFound()
  }

  return <PostContent post={post} />
}
