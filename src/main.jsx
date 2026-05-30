import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { applyThemeToDocument, DEFAULT_COLOR_PRESET } from './config/themes'
import './index.css'
import App from './App.jsx'

applyThemeToDocument({
  mode: 'dark',
  primary: DEFAULT_COLOR_PRESET.primary,
  secondary: DEFAULT_COLOR_PRESET.secondary,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
