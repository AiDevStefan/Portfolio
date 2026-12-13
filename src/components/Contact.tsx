import { ArrowUpRight } from 'lucide-react'
import { profile, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <Reveal>
              <p className="text-sm font-medium text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">Контакты</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl dark:text-[var(--fg)]">
                Связаться
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-md text-base leading-7 text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">
                Открыт к стажировке, junior-позициям и совместным проектам. Можно написать в Telegram или на почту.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {socials.map((social, index) => {
                const external = social.href.startsWith('http')
                return (
                  <Reveal key={social.label} delay={0.12 + index * 0.06}>
                    <a
                      href={social.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 border-b border-[var(--line)] py-3 dark:border-[var(--line)]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[var(--fg-subtle)] dark:text-[var(--fg-subtle)]">
                          <BrandIcon name={social.icon} className="size-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-[var(--fg)] dark:text-[var(--fg)]">{social.label}</span>
                          <span className="block text-sm text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">{social.handle}</span>
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] dark:text-[var(--fg-subtle)] dark:group-hover:text-[var(--accent)]" aria-hidden="true" />
                    </a>
                  </Reveal>
                )
              })}
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-lg border border-[var(--line)] bg-white p-6 dark:border-[var(--line)] dark:bg-[var(--bg)]">
              <form
                action={`mailto:${profile.email}`}
                method="post"
                encType="text/plain"
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--fg)] dark:text-[var(--fg)]">
                    Имя
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="w-full rounded-md border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] dark:border-[var(--line)] dark:bg-[var(--bg-surface-2)] dark:text-[var(--fg)] dark:placeholder:text-[var(--fg-subtle)]"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-[var(--fg)] dark:text-[var(--fg)]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-md border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] dark:border-[var(--line)] dark:bg-[var(--bg-surface-2)] dark:text-[var(--fg)] dark:placeholder:text-[var(--fg-subtle)]"
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-[var(--fg)] dark:text-[var(--fg)]">
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full rounded-md border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] dark:border-[var(--line)] dark:bg-[var(--bg-surface-2)] dark:text-[var(--fg)] dark:placeholder:text-[var(--fg-subtle)]"
                    placeholder="Коротко опишите задачу или вопрос"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                >
                  Отправить письмо
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

