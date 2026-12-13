import { Sparkles } from 'lucide-react'
import Reveal from './Reveal'

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-b border-[var(--line)] dark:border-[var(--line)]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-medium text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">Процесс разработки</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="process-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl dark:text-[var(--fg)]">
              Как я работаю
            </h2>
          </Reveal>
        </div>

        <Reveal className="mt-10 max-w-3xl" delay={0.1}>
          <div className="rounded-lg border border-[var(--line)] bg-white p-6 dark:border-[var(--line)] dark:bg-[var(--bg)]">
            <div className="flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-[var(--line)] text-[var(--fg-muted)] dark:border-[var(--line)] dark:text-[var(--fg-muted)]">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-[var(--fg)] dark:text-[var(--fg)]">AI-assisted development</p>
                <p className="mt-3 text-sm leading-7 text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">
                  Использую подход AI-assisted development (вайб-кодинг). Выступаю в роли архитектора: проектирую
                  структуру, продумываю UX/UI и контролирую результат, а рутинную часть кода генерирую с помощью
                  современных LLM (OpenCode, ChatGPT, Claude). Это позволяет быстрее переходить от идеи к работающему
                  прототипу, не теряя в качестве и типизации.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

