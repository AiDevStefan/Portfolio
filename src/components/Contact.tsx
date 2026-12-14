import { ArrowUpRight } from 'lucide-react'
import { profile, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-12">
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
              <form
                action={`mailto:${profile.email}`}
                method="post"
                encType="text/plain"
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--fg)]">
                    Имя
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="w-full rounded-md border border-[#2a2a2f] bg-[#111111] px-3 py-2.5 text-sm text-[#F2F1F2] placeholder:text-[#8E909A] transition-colors focus:border-[#95A1F9] focus:outline-none"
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
                    autoComplete="email"
                    className="w-full rounded-md border border-[#2a2a2f] bg-[#111111] px-3 py-2.5 text-sm text-[#F2F1F2] placeholder:text-[#8E909A] transition-colors focus:border-[#95A1F9] focus:outline-none"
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
                    className="w-full rounded-md border border-[#2a2a2f] bg-[#111111] px-3 py-2.5 text-sm text-[#F2F1F2] placeholder:text-[#8E909A] transition-colors focus:border-[#95A1F9] focus:outline-none"
                    placeholder="Коротко опишите задачу или вопрос"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center rounded-md bg-[#FF5C00] px-4 py-2.5 text-sm font-medium text-[#000000] transition-colors hover:bg-[#FF7A33] focus-visible:outline-[#FF5C00]"
                >
                  Отправить
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
