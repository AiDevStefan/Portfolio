import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navigation, profile, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur dark:border-[var(--line)] dark:bg-[var(--bg)]/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 md:px-12">
        <a href="#top" className="text-sm font-semibold tracking-tight text-[var(--fg)] dark:text-[var(--fg)]">
          {profile.name}
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-6 md:flex">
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
          <div className="hidden items-center gap-1 sm:flex">
            {socials.map((social) => {
              const external = social.href.startsWith('http')
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="inline-flex size-9 items-center justify-center rounded-md text-[var(--accent)] transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--accent-hover)]"
                >
                  <BrandIcon name={social.icon} className="size-5" />
                </a>
              )
            })}
          </div>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--fg-muted)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--fg)] md:hidden dark:border-[var(--line)] dark:text-[var(--fg-muted)] dark:hover:bg-[var(--bg-surface-2)] dark:hover:text-[var(--fg)]"
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Мобильная навигация"
          className="border-t border-[var(--line)] px-6 py-4 md:hidden dark:border-[var(--line)]"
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
            <div className="mt-2 flex items-center gap-3 border-t border-[var(--line)] pt-3">
              {socials.map((social) => {
                const external = social.href.startsWith('http')
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="inline-flex text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                  >
                    <BrandIcon name={social.icon} className="size-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
