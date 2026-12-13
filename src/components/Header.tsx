import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navigation, profile } from '../data/profile'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur dark:border-[var(--line)] dark:bg-[var(--bg)]/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6">
        <a href="#top" className="text-sm font-semibold tracking-tight text-[var(--fg)] dark:text-[var(--fg)]">
          {profile.name}
        </a>

        <nav aria-label="РћСЃРЅРѕРІРЅР°СЏ РЅР°РІРёРіР°С†РёСЏ" className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] dark:text-[var(--fg-muted)] dark:hover:text-[var(--fg)]"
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
            aria-label={open ? 'Р—Р°РєСЂС‹С‚СЊ РјРµРЅСЋ' : 'РћС‚РєСЂС‹С‚СЊ РјРµРЅСЋ'}
            className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--fg-muted)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--fg)] md:hidden dark:border-[var(--line)] dark:text-[var(--fg-muted)] dark:hover:bg-[var(--bg-surface-2)] dark:hover:text-[var(--fg)]"
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="РњРѕР±РёР»СЊРЅР°СЏ РЅР°РІРёРіР°С†РёСЏ"
          className="border-t border-[var(--line)] px-5 py-4 md:hidden dark:border-[var(--line)]"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-3">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] dark:text-[var(--fg-muted)] dark:hover:text-[var(--fg)]"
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

