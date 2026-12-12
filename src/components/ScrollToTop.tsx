import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

const SHOW_AFTER = 320

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="Наверх"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`group fixed bottom-6 right-6 z-50 inline-flex size-10 items-center justify-center rounded-md bg-[#2563EB] text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md active:translate-y-0 active:scale-95 sm:bottom-8 sm:right-8 dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] ${
        visible ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-3 scale-95 opacity-0'
      }`}
    >
      <ArrowUp className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
    </button>
  )
}
