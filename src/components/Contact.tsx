import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { profile, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import Reveal from './Reveal'
import SectionBackground from './SectionBackground'
import SectionHeading from './SectionHeading'

const labelClass = 'mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--fg-subtle)]'

const fieldClass =
  'w-full rounded-md border border-[var(--line)] bg-[var(--bg-surface-2)] px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:border-[#FF5C00]'

export default function Contact() {
  const [status, setStatus] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    if (!name || !email || !message) {
      setStatus('Заполните все поля.')
      return
    }
    const subject = `Сообщение с портфолио от ${name}`
    const body = `${message}\n\n---\n${name}\n${email}`
    setStatus(`Открываю почтовый клиент… Если ничего не произошло, напишите на ${profile.email}`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <SectionBackground variant="contact" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <SectionHeading
          index="04"
          eyebrow="Контакты"
          title="Связаться"
          titleId="contact-title"
          subtitle="Открыт к стажировке, junior-позициям и совместным проектам."
        />

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <div className="flex flex-col gap-2.5">
            {socials.map((social, index) => {
              const external = social.href.startsWith('http')
              return (
                <Reveal key={social.label} delay={0.1 + index * 0.05}>
                  <a
                    href={social.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex h-14 items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] px-4 transition-all duration-200 hover:border-[#FF5C00] hover:shadow-[0_0_28px_-10px_rgba(255,92,0,0.55)]"
                  >
                    <span className="inline-flex shrink-0 text-[#FF7A00] transition-colors group-hover:text-[#FF9A45]">
                      <BrandIcon name={social.icon} className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium leading-5 text-[var(--fg)]">{social.label}</span>
                      <span className="block truncate font-mono text-xs leading-4 text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
                        {social.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-[var(--fg-subtle)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF5C00]"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Имя
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className={fieldClass}
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={fieldClass}
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className={labelClass}>
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className={fieldClass}
                    placeholder="Коротко опишите задачу или вопрос"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#FF5C00] px-5 text-sm font-medium text-[#000000] transition-colors hover:bg-[#FF7A33]"
                >
                  Отправить
                </button>
                {status && (
                  <p role="status" className="text-xs leading-5 text-[var(--fg-muted)]">
                    {status}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
