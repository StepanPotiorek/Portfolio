import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted variable fonts (OFL) — Fraunces display serif + Inter UI sans.
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import '@fontsource-variable/inter/index.css'

import './styles/tokens.css'
import './styles/base.css'
import './styles/utilities.css'

import App from './App.tsx'

// Marks JS availability — reveal choreography only activates with this class.
document.documentElement.classList.add('js')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
