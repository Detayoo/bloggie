// ─────────────────────────────────────────────────────────────
// ─── Supabase Configuration ───
// Browser-side Supabase client. Reads from env vars set in .env.local.
// This is the single source of truth for all Supabase queries in the app.
// ─────────────────────────────────────────────────────────────

import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "[supabase] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY — " +
    "queries will fail until these are set in .env.local and the dev server is restarted."
  )
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as unknown as ReturnType<typeof createClient>)
