import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navigation, profile } from '../data/profile'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E5] bg-[#FAFAFA]/90 backdrop-blur dark:border-[#27272A] dark:bg-[#09090B]/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
        <a href="#top" className="text-sm font-semibold tracking-tight text-[#111111] dark:text-[#EDEDED]">
          {profile.name}
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-[#525252] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#EDEDED]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex size-9 items-center justify-center rounded-md border border-[#E5E5E5] text-[#525252] hover:bg-[#F5F5F5] hover:text-[#111111] md:hidden dark:border-[#27272A] dark:text-[#A1A1AA] dark:hover:bg-[#18181B] dark:hover:text-[#EDEDED]"
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Мобильная навигация"
          className="border-t border-[#E5E5E5] px-5 py-4 md:hidden dark:border-[#27272A]"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-3">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="text-sm text-[#525252] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#EDEDED]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
