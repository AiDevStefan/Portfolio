import { Download, Sparkles } from 'lucide-react'
import { profile, profileFacts, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import Reveal from './Reveal'

const github = socials.find((social) => social.icon === 'github')

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="flex min-h-[calc(100svh-4rem)] items-center border-b border-[var(--line)]">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-12">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-medium text-[var(--fg-muted)]">О себе</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="process-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
              Кто я и как я работаю
            </h2>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-subtle)]">Кто я</p>
              <p className="mt-4 text-sm leading-7 text-[var(--fg-muted)] sm:text-[15px] sm:leading-relaxed">
                {profile.summary}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--fg-muted)] sm:text-[15px] sm:leading-relaxed">
                Делаю упор на понятную архитектуру, строгую типизацию и аккуратные интерфейсы: от лендингов и магазинов до AI-инструментов с RAG на Next.js.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF5C00] px-4 py-2.5 text-sm font-medium text-[#000000] transition-colors hover:bg-[#FF7A33]"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Скачать резюме
                </a>
                {github && (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--fg)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                  >
                    <BrandIcon name="github" className="size-4" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex h-full flex-col rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-subtle)]">Процесс разработки</p>
              <div className="mt-4 flex items-center gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-[var(--line)] text-[var(--fg-muted)]">
                  <Sparkles className="size-4" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-[var(--fg)]">AI-assisted development</h3>
              </div>
              <p className="mt-5 text-sm leading-7 text-[var(--fg-muted)] sm:text-[15px] sm:leading-relaxed">
                Использую AI-assisted development (вайб-кодинг). Проектирую архитектуру и контролирую качество, а рутинный код генерирую через LLM (OpenCode, Claude). Это ускоряет переход от идеи к прототипу без потери в типизации.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {profileFacts.map((fact) => (
              <div key={fact.label} className="bg-[var(--bg-surface)] p-5">
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-subtle)]">{fact.label}</dt>
                <dd className="mt-2 text-sm leading-6 text-[var(--fg)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
