import { profile, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto max-w-5xl px-6 py-8 md:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm text-[var(--fg-subtle)]">c {year} {profile.name}</p>
            <p className="text-sm text-[var(--fg-subtle)]">
              Сделано на React и TypeScript и Tailwind CSS
              <span className="mt-1 block text-[var(--fg-muted)]">все сделано с использованием AI-агентов</span>
            </p>
          </div>

          <div className="flex flex-row items-center gap-4">
            {socials.map((social) => {
              const external = social.href.startsWith('http')
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="inline-flex text-[#FF7A00] transition-colors hover:text-[#FF9A45]"
                >
                  <BrandIcon name={social.icon} className="size-6" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
