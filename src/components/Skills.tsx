import { Code2, Layers3, Wrench } from 'lucide-react'
import { skillGroups } from '../data/skills'
import Reveal from './Reveal'

const icons = [Code2, Layers3, Wrench]

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="flex min-h-[calc(100svh-4rem)] items-center border-b border-[var(--line)] dark:border-[var(--line)]">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-12">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-medium text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">Стек</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="skills-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl dark:text-[var(--fg)]">
              Чем пользуюсь
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-7 text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">
              Инструменты, которые использую в проектах.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index] ?? Code2

            return (
              <Reveal key={group.title} delay={index * 0.08}>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--fg-muted)] dark:border-[var(--line)] dark:text-[var(--fg-muted)]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--fg)] dark:text-[var(--fg)]">{group.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-[var(--fg-muted)] dark:text-[var(--fg-muted)]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
