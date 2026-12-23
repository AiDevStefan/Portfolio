import { Code2, Layers3, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillGroups } from '../data/skills'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { SkillIcon } from './SkillIcon'

const groupIcons: LucideIcon[] = [Code2, Layers3, Wrench]

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="flex min-h-[calc(100svh-4rem)] items-center border-b border-[var(--line)]">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <SectionHeading
          index="03"
          eyebrow="Стек"
          title="Чем пользуюсь"
          titleId="skills-title"
          subtitle="Только то, что реально открываю в редакторе."
        />

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-lg border border-[var(--line)] bg-[var(--bg-surface)]">
            {skillGroups.map((group, index) => {
              const Icon = groupIcons[index] ?? Code2

              return (
                <div
                  key={group.title}
                  className="grid gap-4 border-t border-[var(--line)] p-6 first:border-t-0 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:items-center sm:gap-8 sm:p-8"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="size-4 text-[#FF5C00]" aria-hidden="true" />
                    <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--fg-subtle)]">{group.title}</h3>
                  </div>

                  <ul className="flex flex-wrap gap-2.5" aria-label={group.title}>
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="group/pill inline-flex h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-surface-2)] px-4 font-mono text-[13px] text-[var(--fg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5C00] hover:shadow-[0_0_26px_-8px_rgba(255,92,0,0.65)]"
                      >
                        <SkillIcon
                          name={item}
                          className="size-[18px] shrink-0 text-[var(--fg-muted)] transition-colors duration-200 group-hover/pill:text-[#FF5C00]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
