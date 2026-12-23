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

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 md:px-12">
        <motion.p
          className="text-sm font-medium text-[var(--fg-muted)]"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          AI-Assisted Frontend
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
            className="block h-auto w-full overflow-visible"
            role="img"
            aria-label={profile.name}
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
          className="mt-2 text-base font-medium tracking-wide text-[var(--fg-muted)] sm:text-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 2.0, ease: [0.16, 1, 0.3, 1] }}
        >
          Frontend Developer
        </motion.p>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-7 text-[var(--fg-muted)] sm:text-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 2.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.summary}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 2.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#FF5C00] px-4 py-2.5 text-sm font-medium text-[#000000] transition-colors hover:bg-[#FF7A33]"
          >
            Смотреть проекты
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg border border-[var(--fg)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
          >
            Связаться
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-2.5 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            <Download className="size-4" aria-hidden="true" />
            Резюме
          </a>
        </motion.div>
      </div>
    </section>
  )
}
