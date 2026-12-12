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
              <p className="text-sm font-medium text-[#525252] dark:text-[#A1A1AA]">Контакты</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#EDEDED]">
                Связаться
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-md text-base leading-7 text-[#525252] dark:text-[#A1A1AA]">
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
                      className="group flex items-center justify-between gap-4 border-b border-[#E5E5E5] py-3 dark:border-[#27272A]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[#737373] dark:text-[#71717A]">
                          <BrandIcon name={social.icon} className="size-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-[#111111] dark:text-[#EDEDED]">{social.label}</span>
                          <span className="block text-sm text-[#525252] dark:text-[#A1A1AA]">{social.handle}</span>
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 text-[#737373] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB] dark:text-[#71717A] dark:group-hover:text-[#3B82F6]" aria-hidden="true" />
                    </a>
                  </Reveal>
                )
              })}
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-lg border border-[#E5E5E5] bg-white p-6 dark:border-[#27272A] dark:bg-[#09090B]">
              <form
                action={`mailto:${profile.email}`}
                method="post"
                encType="text/plain"
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#111111] dark:text-[#EDEDED]">
                    Имя
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="w-full rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#111111] placeholder:text-[#A3A3A3] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#EDEDED] dark:placeholder:text-[#71717A]"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#111111] dark:text-[#EDEDED]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#111111] placeholder:text-[#A3A3A3] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#EDEDED] dark:placeholder:text-[#71717A]"
                    placeholder="name@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#111111] dark:text-[#EDEDED]">
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#111111] placeholder:text-[#A3A3A3] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#EDEDED] dark:placeholder:text-[#71717A]"
                    placeholder="Коротко опишите задачу или вопрос"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8]"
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
