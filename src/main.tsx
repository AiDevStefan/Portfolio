import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Не найден элемент #root')
}

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

if (!window.location.hash) {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
