import { Card, Slider } from 'even-toolkit/web'
import {
  DISPLAY_TIMEOUT_LEVELS,
  displayTimeoutLabel,
  type DisplayTimeout,
} from '../hooks/useSettings'

interface Props {
  value: DisplayTimeout
  onChange: (v: DisplayTimeout) => void
}

const MAX_INDEX = DISPLAY_TIMEOUT_LEVELS.length - 1

export function DisplayTimeoutSlider({ value, onChange }: Props) {
  // Map the enum value to the slider's numeric index and back.
  const index = Math.max(0, DISPLAY_TIMEOUT_LEVELS.indexOf(value))

  return (
    <Card>
      <div className="px-4 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
            Display Timeout
          </span>
          <span className="text-sm font-medium text-[var(--color-text)]">
            {displayTimeoutLabel(value)}
          </span>
        </div>

        <Slider
          value={index}
          min={0}
          max={MAX_INDEX}
          step={1}
          onChange={(i) => onChange(DISPLAY_TIMEOUT_LEVELS[i] ?? 'always')}
        />

        <div className="flex justify-between text-[10px] text-[var(--color-text-muted)]">
          {DISPLAY_TIMEOUT_LEVELS.map((t) => (
            <span key={String(t)}>{displayTimeoutLabel(t)}</span>
          ))}
        </div>

        <p className="text-xs text-[var(--color-text-muted)]">
          How long the HUD stays visible before hiding. Single-tap the glasses touchpad to show it again.
        </p>
      </div>
    </Card>
  )
}
