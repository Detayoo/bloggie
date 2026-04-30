// ─────────────────────────────────────────────────────────────
// Global OG Image Generator — /app/opengraph-image
// ─────────────────────────────────────────────────────────────
// Generates the main social share image for the homepage.
//
// ─── Design Aesthetic ───
// - Massive bold logo
// - Abstract grid/dots background
// - High-contrast branding
// ─────────────────────────────────────────────────────────────

import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'tayo adedigba — design engineer notebook'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#000',
          backgroundImage: 'linear-gradient(rgba(255, 0, 128, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 0, 128, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        {/* Glow behind logo */}
        <div
          style={{
            position: 'absolute',
            width: '800px',
            height: '800px',
            background: 'radial-gradient(circle, rgba(255,0,128,0.1) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          {/* Logo Mark */}
          <div
            style={{
              width: '100px',
              height: '100px',
              background: '#FF0080',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 60px rgba(255,0,128,0.3)',
            }}
          >
            <div style={{ width: '40px', height: '40px', border: '8px solid #fff', borderRadius: '8px' }} />
          </div>

          {/* Logo Text */}
          <h1
            style={{
              fontSize: '140px',
              fontWeight: 900,
              color: '#fff',
              letterSpacing: '-0.07em',
              margin: 0,
              padding: 0,
            }}
          >
            tayo adedigba
          </h1>

          <p
            style={{
              fontSize: '32px',
              color: '#888',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              marginTop: '-10px',
            }}
          >
            a design engineer&apos;s notebook
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
