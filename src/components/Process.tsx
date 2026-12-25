import { Download } from 'lucide-react'
import { profile, profileFacts, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import Reveal from './Reveal'
import SectionBackground from './SectionBackground'
import SectionHeading from './SectionHeading'

const github = socials.find((social) => social.icon === 'github')

const steps = [
  { number: '01', title: 'Идея' },
  { number: '02', title: 'Прототип за вечер' },
  { number: '03', title: 'Типы и тесты' },
  { number: '04', title: 'Деплой' },
]

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-[var(--line)]"
    >
      <SectionBackground variant="process" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <SectionHeading
          index="02"
          eyebrow="О себе"
          title="Кто я и как я работаю"
          titleId="process-title"
          subtitle="Коротко о подходе и четырёх шагах от идеи до деплоя."
        />

        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-8 rounded-lg border border-[var(--line)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
            <div className="flex flex-col">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-subtle)]">Манифест</p>
              <p className="mt-4 text-base leading-7 text-[var(--fg)]">
                Делаю интерфейсы, понятные с первого клика. Люблю быстрый прототип, честные типы и код без магии.
                AI-агенты забирают рутину — решения оставляю себе.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#FF5C00] px-4 text-sm font-medium text-[#000000] transition-colors hover:bg-[#FF7A33]"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Скачать резюме
                </a>
                {github && (
                  <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 px-1 font-mono text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                  >
                    <BrandIcon name="github" className="size-4" />
                    GitHub
                  </a>
                )}
              </div>
            </div>

            <div className="border-t border-[var(--line)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-subtle)]">Как я работаю</p>
              <ol className="mt-2 divide-y divide-[var(--line)]">
                {steps.map((step) => (
                  <li key={step.number} className="flex items-center gap-4 py-4 first:pt-2 last:pb-0">
                    <span className="font-mono text-xs font-medium text-[#FF5C00]">{step.number}</span>
                    <span className="text-base font-medium text-[var(--fg)]">{step.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {profileFacts.map((fact) => (
              <div key={fact.label} className="bg-[var(--bg-surface)] p-5">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--fg-subtle)]">{fact.label}</dt>
                <dd className="mt-2 text-sm leading-6 text-[var(--fg)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
