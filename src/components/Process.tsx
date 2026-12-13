import { Sparkles } from 'lucide-react'
import Reveal from './Reveal'

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-medium text-[var(--fg-muted)]">Процесс разработки</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="process-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
              Как я работаю
            </h2>
          </Reveal>
        </div>

        <Reveal className="mt-10 max-w-3xl" delay={0.1}>
          <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-[var(--line)] text-[var(--fg-muted)]">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <p className="text-lg font-semibold text-[var(--fg)]">AI-assisted development</p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
              Использую AI-assisted development (вайб-кодинг). Проектирую архитектуру и контролирую качество, а рутинный код генерирую через LLM (OpenCode, Claude). Это ускоряет переход от идеи к прототипу без потери в типизации.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
