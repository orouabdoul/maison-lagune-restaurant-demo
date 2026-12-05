import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { site } from './config/site'
import { LangProvider } from './i18n'
import { OrderProvider } from './order'

// Couleurs pilotées par config/site.ts → variables CSS utilisées par Tailwind
const root = document.documentElement
Object.entries(site.theme.colors).forEach(([key, value]) => root.style.setProperty(`--${key}`, value))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <OrderProvider>
        <App />
      </OrderProvider>
    </LangProvider>
  </StrictMode>,
)

