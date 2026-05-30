/** Hardcoded theme presets — primary & secondary accent colors */
export const COLOR_PRESETS = [
  { id: 'blue-red', label: 'Blue / Red', primary: '#4f8ef7', secondary: '#e8685a' },
  { id: 'purple-orange', label: 'Purple / Orange', primary: '#8b5cf6', secondary: '#f97316' },
  { id: 'teal-pink', label: 'Teal / Pink', primary: '#14b8a6', secondary: '#ec4899' },
  { id: 'green-amber', label: 'Green / Amber', primary: '#22c55e', secondary: '#f59e0b' },
]

export const DEFAULT_COLOR_PRESET = COLOR_PRESETS[0]

export const MODE_PALETTES = {
  dark: {
    bgDeep: '#0a0c10',
    bgSurface: '#111318',
    bgCard: '#161a22',
    bgCardHover: '#1c2130',
    bgElevated: '#1f2535',
    border: '#232a38',
    borderBright: '#2e3850',
    textPrimary: '#e8ecf4',
    textSecondary: '#8492a8',
    textMuted: '#4a5568',
    success: '#3ecf8e',
    warning: '#f5a623',
  },
  light: {
    bgDeep: '#f1f5f9',
    bgSurface: '#ffffff',
    bgCard: '#f8fafc',
    bgCardHover: '#f1f5f9',
    bgElevated: '#e2e8f0',
    border: '#e2e8f0',
    borderBright: '#cbd5e1',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textMuted: '#94a3b8',
    success: '#16a34a',
    warning: '#d97706',
  },
}

export function applyThemeToDocument({ mode, primary, secondary }) {
  const palette = MODE_PALETTES[mode] ?? MODE_PALETTES.dark
  const root = document.documentElement

  root.dataset.theme = mode
  root.style.setProperty('--primary', primary)
  root.style.setProperty('--secondary', secondary)
  root.style.setProperty('--primary-glow', hexToRgba(primary, 0.15))
  root.style.setProperty('--primary-muted', hexToRgba(primary, mode === 'dark' ? 0.08 : 0.1))
  root.style.setProperty('--primary-border', hexToRgba(primary, 0.4))
  root.style.setProperty('--secondary-muted', hexToRgba(secondary, 0.12))
  root.style.setProperty('--secondary-border', hexToRgba(secondary, 0.3))

  Object.entries(palette).forEach(([key, value]) => {
    root.style.setProperty(`--${camelToKebab(key)}`, value)
  })
}

function camelToKebab(str) {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
}

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
