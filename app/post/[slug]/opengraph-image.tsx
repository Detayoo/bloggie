// ─────────────────────────────────────────────────────────────
// Dynamic OG Image Generator — /post/[slug]/opengraph-image
// ─────────────────────────────────────────────────────────────
// This file automatically generates a cinematic social share
// image for every blog post using Next.js ImageResponse.
//
// ─── Design Aesthetic ───
// - High-contrast black background
// - Vibrant pink typography (#ff0080)
// - Bold, cinematic layout inspired by Vercel/Design-Engineer styles
// ─────────────────────────────────────────────────────────────

import { ImageResponse } from 'next/og'
import { supabase } from '@/lib/supabase'

export const runtime = 'edge'

// Image metadata
export const alt = 'tayo adedigba post'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  
  // ─── Fetch Post Title ───
  const { data: post } = await supabase
    .from('posts')
    .select('title')
    .eq('slug', slug)
    .single()

  const title = post?.title || 'tayo adedigba'

  return new ImageResponse(
    (
      // ─── Image Layout (JSX with restricted CSS) ───
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#000',
          backgroundImage: 'radial-gradient(circle at 25px 25px, #333 2%, transparent 0%), radial-gradient(circle at 75px 75px, #333 2%, transparent 0%)',
          backgroundSize: '100px 100px',
          padding: '80px',
        }}
      >
        {/* Subtle Glow */}
        <div
          style={{
            position: 'absolute',
            top: -150,
            left: -150,
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(255,0,128,0.15) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />

        {/* Branding */}
        <div
          style={{
            position: 'absolute',
            top: '60px',
            left: '80px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#FF0080' }} />
          <span style={{ color: '#fff', fontSize: '24px', fontWeight: 600, letterSpacing: '-0.02em' }}>tayo adedigba</span>
        </div>

        {/* Main Title — Bold Cinematic Grid */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: '0',
          }}
        >
          {/* We split the title or just wrap it in a massive bold block */}
          <h1
            style={{
              fontSize: title.length > 20 ? '80px' : '120px',
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: '-0.06em',
              color: '#FF0080',
              textTransform: 'uppercase',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexWrap: 'wrap',
              textAlign: 'left',
              wordBreak: 'break-word',
            }}
          >
            {title}
          </h1>
        </div>

        {/* Domain footer */}
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            left: '80px',
            color: '#666',
            fontSize: '20px',
            fontWeight: 500,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}
        >
          adedigba.online
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
