import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Р’РєР»СЋС‡РёС‚СЊ СЃРІРµС‚Р»СѓСЋ С‚РµРјСѓ' : 'Р’РєР»СЋС‡РёС‚СЊ С‚С‘РјРЅСѓСЋ С‚РµРјСѓ'}
      title={isDark ? 'РЎРІРµС‚Р»Р°СЏ С‚РµРјР°' : 'РўС‘РјРЅР°СЏ С‚РµРјР°'}
      className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--line)] bg-transparent text-[var(--fg-muted)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--fg)] dark:border-[var(--line)] dark:text-[var(--fg-muted)] dark:hover:bg-[var(--bg-surface-2)] dark:hover:text-[var(--fg)]"
    >
      {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </button>
  )
}

