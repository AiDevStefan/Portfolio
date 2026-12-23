import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { profile, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import Reveal from './Reveal'

const fieldClass =
  'w-full rounded-md border border-[var(--line)] bg-[var(--bg-surface-2)] px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] transition-colors focus:border-[var(--accent)]'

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
    <section id="contact" aria-labelledby="contact-title" className="flex min-h-[calc(100svh-4rem)] items-center">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <p className="text-sm font-medium text-[var(--fg-muted)]">Контакты</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                Связаться
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-md text-base leading-7 text-[var(--fg-muted)]">
                Открыт к стажировке, junior-позициям и совместным проектам. Напишите удобным способом.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-4">
              {socials.map((social, index) => {
                const external = social.href.startsWith('http')
                return (
                  <Reveal key={social.label} delay={0.12 + index * 0.06}>
                    <a
                      href={social.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4 py-1"
                    >
                      <span className="inline-flex shrink-0 text-[#FF7A00] transition-colors group-hover:text-[#FF9A45]">
                        <BrandIcon name={social.icon} className="size-6" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-[var(--fg)]">{social.label}</span>
                        <span className="block truncate text-sm text-[var(--fg-muted)] transition-colors group-hover:text-[var(--fg)]">
                          {social.value}
                        </span>
                      </span>
                      <ArrowUpRight className="ml-auto size-4 shrink-0 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF7A00]" aria-hidden="true" />
                    </a>
                  </Reveal>
                )
              })}
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--fg)]">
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
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-[var(--fg)]">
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
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-[var(--fg)]">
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
                  className="inline-flex items-center rounded-md bg-[#FF5C00] px-4 py-2.5 text-sm font-medium text-[#000000] transition-colors hover:bg-[#FF7A33]"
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
