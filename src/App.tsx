import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#525252] dark:bg-[#09090B] dark:text-[#A1A1AA]">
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
