import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg-muted)] dark:bg-[var(--bg)] dark:text-[var(--fg-muted)]">
      <a href="#main-content" className="skip-link">
        РџРµСЂРµР№С‚Рё Рє СЃРѕРґРµСЂР¶РёРјРѕРјСѓ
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

