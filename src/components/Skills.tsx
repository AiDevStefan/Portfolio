import { Code2, Layers3, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillGroups } from '../data/skills'
import Reveal from './Reveal'
import SectionBackground from './SectionBackground'
import SectionHeading from './SectionHeading'
import { SkillIcon } from './SkillIcon'

const groupIcons: LucideIcon[] = [Code2, Layers3, Wrench]

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-[var(--line)]"
    >
      <SectionBackground variant="skills" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <SectionHeading
          index="03"
          eyebrow="Стек"
          title="Чем пользуюсь"
          titleId="skills-title"
          subtitle="Только то, что реально открываю в редакторе."
        />

        <Reveal delay={0.1}>
          <div className="mt-10">
            {skillGroups.map((group, index) => {
              const Icon = groupIcons[index] ?? Code2
              const isFirst = index === 0
              const isLast = index === skillGroups.length - 1
              const rowSpacing = isFirst
                ? 'pb-6 sm:pb-7'
                : isLast
                  ? 'border-t border-[var(--line)] pt-6 sm:pt-7'
                  : 'border-t border-[var(--line)] py-6 sm:py-7'

              return (
                <div key={group.title} className={rowSpacing}>
                  <div className="flex items-center gap-2.5">
                    <Icon className="size-4 text-[#FF5C00]" aria-hidden="true" />
                    <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--fg-subtle)]">{group.title}</h3>
                  </div>

                  <ul
                    className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-6"
                    aria-label={group.title}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="group/pill flex flex-col items-center gap-2.5 text-center sm:gap-3"
                      >
                        <SkillIcon
                          name={item}
                          className="size-12 shrink-0 drop-shadow-[0_6px_16px_rgba(0,0,0,0.18)] transition-transform duration-200 group-hover/pill:-translate-y-1 group-hover/pill:scale-105 sm:size-16"
                        />
                        <span className="font-mono text-sm text-[var(--fg-muted)] transition-colors duration-200 group-hover/pill:text-[var(--fg)]">
                          {item}
                        </span>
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
