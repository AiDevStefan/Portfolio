import { ArrowRight, Download } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import HeroBackground from './HeroBackground'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-[var(--line)]">
      <HeroBackground />
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.04] [background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22 viewBox=%220 0 160 160%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22saturate%22 values=%220%22/%3E%3C/filter%3E%3Crect width=%22160%22 height=%22160%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 md:px-12 md:py-20">
        <div className="flex w-full flex-col items-start">
          <h1 className="sr-only">{profile.name} — {profile.role}</h1>

          <motion.p
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)]"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="size-1.5 rounded-full bg-[#FF5C00]" aria-hidden="true" />
            AI-assisted frontend
          </motion.p>

          <div className="relative mt-6 w-full max-w-3xl">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-[2%] top-1/2 -z-10 h-44 w-[85%] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,92,0,0.95)_0%,rgba(255,92,0,0.35)_35%,transparent_72%)] blur-3xl sm:h-64"
              animate={reduceMotion ? undefined : { scale: [0.92, 1.1, 0.92], opacity: [0.18, 0.24, 0.18] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.svg
              viewBox="0 0 860 220"
              className="-ml-[0.814%] block h-auto w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <style>{`.hero-signature{font-family:'Orbitron',sans-serif;font-size:140px;font-weight:900;letter-spacing:0.04em;}`}</style>
                <clipPath id="stefan-inner-stroke">
                  <text x="0" y="150" className="hero-signature">
                    Stefan
                  </text>
                </clipPath>
              </defs>

              <motion.text
                x="0"
                y="150"
                className="hero-signature"
                fill="#FF5C00"
                initial={reduceMotion ? false : { fillOpacity: 0 }}
                animate={{ fillOpacity: 1 }}
                transition={{ duration: 1.8, delay: 0.5, ease: 'easeInOut' }}
              >
                Stefan
              </motion.text>

              <motion.text
                x="0"
                y="150"
                className="hero-signature"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1000"
                clipPath="url(#stefan-inner-stroke)"
                initial={reduceMotion ? false : { strokeDashoffset: 1000, strokeOpacity: 1 }}
                animate={{ strokeDashoffset: 0, strokeOpacity: 0 }}
                transition={{
                  strokeDashoffset: { duration: 1.8, delay: 0.5, ease: 'easeInOut' },
                  strokeOpacity: { duration: 0.5, delay: 2.2, ease: 'easeOut' },
                }}
              >
                Stefan
              </motion.text>
            </motion.svg>
          </div>

          <motion.p
            className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-base font-medium tracking-wide text-[var(--fg)] sm:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: reduceMotion ? 0 : 2.0, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.role}
            <span className="font-mono text-xs text-[var(--fg-subtle)] sm:text-sm" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-xs font-normal text-[var(--fg-muted)] sm:text-sm">
              React · TypeScript · Tailwind
            </span>
          </motion.p>

          <motion.p
            className="mt-5 max-w-2xl text-base leading-7 text-[var(--fg-muted)] sm:text-lg sm:leading-8"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : 2.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.summary}
          </motion.p>

          <motion.p
            className="mt-5 font-mono text-sm text-[var(--fg-muted)]"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : 2.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#FF5C00]" aria-hidden="true">
              &gt;
            </span>{' '}
            open to work <span className="mx-1 text-[var(--fg-subtle)]" aria-hidden="true">·</span> Moscow / remote
            <span className="cursor-blink ml-1.5 inline-block h-4 w-2 translate-y-[2px] bg-[#FF5C00]" aria-hidden="true" />
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : 2.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#projects"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF5C00] px-5 text-sm font-medium text-[#000000] transition-colors hover:bg-[#FF7A33]"
            >
              Смотреть проекты
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[var(--fg)] px-5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
            >
              Связаться
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--fg)]"
            >
              <Download className="size-4" aria-hidden="true" />
              Резюме
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
