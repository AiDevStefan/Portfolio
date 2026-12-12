import { profile, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm text-neutral-500 dark:text-neutral-500">
              © {year} {profile.name}
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-500">
              Сделано на React · TypeScript · Tailwind CSS
              <span className="mt-1 block text-neutral-400 dark:text-neutral-600">
                Код написан с использованием AI-ассистентов
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const external = social.href.startsWith('http')
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={social.label}
                  className="inline-flex size-9 items-center justify-center rounded-md border border-neutral-200 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-500 dark:hover:bg-neutral-900 dark:hover:text-neutral-100"
                >
                  <BrandIcon name={social.icon} className="size-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
