import { Code2, Layers3, Wrench } from 'lucide-react'
import { skillGroups } from '../data/skills'
import Reveal from './Reveal'

const icons = [Code2, Layers3, Wrench]

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-b border-[#E5E5E5] dark:border-[#27272A]">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-medium text-[#525252] dark:text-[#A1A1AA]">Навыки</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="skills-title" className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#EDEDED]">
              Стек технологий
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-7 text-[#525252] dark:text-[#A1A1AA]">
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
                    <span className="inline-flex size-9 items-center justify-center rounded-md border border-[#E5E5E5] text-[#525252] dark:border-[#27272A] dark:text-[#A1A1AA]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-[#111111] dark:text-[#EDEDED]">{group.title}</h3>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-[#525252] dark:text-[#A1A1AA]">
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
