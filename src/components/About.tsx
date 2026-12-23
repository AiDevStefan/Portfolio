import { Download } from 'lucide-react'
import { profile, profileFacts, socials } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import Reveal from './Reveal'

const github = socials.find((social) => social.icon === 'github')

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-[var(--line)]">
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <Reveal>
              <p className="text-sm font-medium text-[var(--fg-muted)]">О себе</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="about-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                Кто я
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-base leading-7 text-[var(--fg-muted)]">{profile.summary}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-3 text-base leading-7 text-[var(--fg-muted)]">
                Делаю упор на понятную архитектуру, строгую типизацию и аккуратные интерфейсы: от лендингов и магазинов до AI-инструментов с RAG на Next.js.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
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
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <dl className="grid gap-px overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
              {profileFacts.map((fact) => (
                <div key={fact.label} className="bg-[var(--bg-surface)] p-5">
                  <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-subtle)]">{fact.label}</dt>
                  <dd className="mt-2 text-sm leading-6 text-[var(--fg)]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
