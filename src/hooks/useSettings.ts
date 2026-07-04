import { useState, useCallback } from 'react'

/**
 * How long the glasses HUD stays visible after a reveal before auto-hiding.
 * A number is a duration in seconds; 'always' disables auto-hide entirely.
 */
export type DisplayTimeout = 6 | 10 | 20 | 'always'

/** Slider stops, left (shortest) → right (never hides). */
export const DISPLAY_TIMEOUT_LEVELS: DisplayTimeout[] = [6, 10, 20, 'always']

export function displayTimeoutLabel(t: DisplayTimeout): string {
  return t === 'always' ? 'Always on' : `${t}s`
}

export interface Settings {
  clockEnabled: boolean
  weatherEnabled: boolean
  micEnabled: boolean
  showDecibels: boolean
  displayTimeout: DisplayTimeout
}

const DEFAULTS: Settings = {
  clockEnabled: true,
  weatherEnabled: false,
  micEnabled: false,
  showDecibels: true,
  displayTimeout: 'always',
}

const STORAGE_KEY = 'hud-settings-v2'

function load(): Settings {
  let settings: Settings = { ...DEFAULTS }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) settings = { ...DEFAULTS, ...JSON.parse(raw) }
  } catch {
    // ignore
  }

  // Guard against stale/corrupt persisted values for the timeout enum.
  const displayTimeout = DISPLAY_TIMEOUT_LEVELS.includes(settings.displayTimeout)
    ? settings.displayTimeout
    : DEFAULTS.displayTimeout

  return { ...settings, clockEnabled: true, micEnabled: false, displayTimeout }
}

export function useSettings() {
  const [settings, setSettingsState] = useState<Settings>(load)

  const setSettings = useCallback((patch: Partial<Settings>) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...patch }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }, [])

  return { settings, setSettings }
}
