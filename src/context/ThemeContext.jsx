import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  applyThemeToDocument,
  COLOR_PRESETS,
  DEFAULT_COLOR_PRESET,
} from '../config/themes'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('dark')
  const [colorPresetId, setColorPresetId] = useState(DEFAULT_COLOR_PRESET.id)

  const colorPreset = useMemo(
    () => COLOR_PRESETS.find((p) => p.id === colorPresetId) ?? DEFAULT_COLOR_PRESET,
    [colorPresetId],
  )

  useEffect(() => {
    applyThemeToDocument({
      mode,
      primary: colorPreset.primary,
      secondary: colorPreset.secondary,
    })
  }, [mode, colorPreset])

  const toggleMode = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'))

  const value = useMemo(
    () => ({
      mode,
      setMode,
      toggleMode,
      colorPreset,
      colorPresetId,
      setColorPresetId,
      colorPresets: COLOR_PRESETS,
      primary: colorPreset.primary,
      secondary: colorPreset.secondary,
    }),
    [mode, colorPreset, colorPresetId],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
