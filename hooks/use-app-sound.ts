// ─────────────────────────────────────────────────────────────
// useAppSound — Centralized, reusable sound hook
// ─────────────────────────────────────────────────────────────
// This is the SINGLE interface for all sounds in the app.
// Components never import `use-sound` directly — they use this hook.
//
// ─── use-sound Integration ───
// Wraps the `use-sound` package with a named-sound API so
// adding/changing sounds is a one-file change.
// ─────────────────────────────────────────────────────────────

"use client"

import useSound from "use-sound"

/**
 * Sound registry — maps friendly names to file paths + default options.
 * To add a new sound, add an entry here.
 */
const SOUND_REGISTRY = {
  kudos: {
    src: "/sounds/sent-message.mp3",
    options: { volume: 0.6 },
  },
  tick: {
    src: "/sounds/sent-message.mp3",
    options: { volume: 0.25, playbackRate: 1.8 },
  },
  success: {
    src: "/sounds/sent-message.mp3",
    options: { volume: 0.5, playbackRate: 1.2 },
  },
} as const

export type SoundName = keyof typeof SOUND_REGISTRY

interface UseAppSoundOptions {
  /** Override the default volume (0–1) */
  volume?: number
  /** Override the default playback rate (0.5–4) */
  playbackRate?: number
  /** Whether to interrupt currently-playing instance */
  interrupt?: boolean
}

/**
 * useAppSound — play named sounds with a simple API.
 *
 * @example
 * ```tsx
 * const { play } = useAppSound("kudos")
 * <button onClick={play}>Send kudos</button>
 * ```
 */
export function useAppSound(name: SoundName, overrides?: UseAppSoundOptions) {
  const entry = SOUND_REGISTRY[name]

  const [play, { stop, sound }] = useSound(entry.src, {
    ...entry.options,
    ...overrides,
    interrupt: overrides?.interrupt ?? true,
  })

  return {
    play,
    stop,
    /** The underlying Howl instance (for advanced control) */
    sound,
  }
}
