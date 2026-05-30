import { Moon, Sun, Palette } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { cn } from '../../utils/cn'

export function Header({ title }) {
  const { mode, toggleMode, colorPresets, colorPresetId, setColorPresetId } = useTheme()

  return (
    <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-bg-surface px-5 py-3">
      <h1 className="font-display text-lg font-extrabold tracking-tight text-text-primary">
        {title}
      </h1>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 sm:flex">
          <Palette size={14} className="text-text-muted" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Theme
          </span>
          <div className="flex gap-1.5" role="group" aria-label="Color presets">
            {colorPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                title={preset.label}
                aria-label={preset.label}
                aria-pressed={colorPresetId === preset.id}
                onClick={() => setColorPresetId(preset.id)}
                className={cn(
                  'flex size-7 items-center justify-center rounded-lg border transition-all',
                  colorPresetId === preset.id
                    ? 'border-primary ring-2 ring-primary/30'
                    : 'border-border hover:border-border-bright',
                )}
              >
                <span className="flex size-4 overflow-hidden rounded-full">
                  <span className="w-1/2" style={{ background: preset.primary }} />
                  <span className="w-1/2" style={{ background: preset.secondary }} />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="h-5 w-px bg-border" aria-hidden="true" />

        <button
          type="button"
          onClick={toggleMode}
          className="flex size-9 items-center justify-center rounded-lg border border-border bg-bg-card text-text-secondary transition-colors hover:border-border-bright hover:text-text-primary"
          aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={mode === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
