import { useEffect } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg-muted)] dark:bg-[var(--bg)] dark:text-[var(--fg-muted)]">
      <a href="#main-content" className="skip-link">
        Перейти к содержимому
      </a>
      <Header />
      <main id="main-content">
        <Home />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
