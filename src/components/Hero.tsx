import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--line)]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--fg)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--fg)_5%,transparent)_1px,transparent_1px)] bg-[size:72px_72px] opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)]" />
        <motion.div
          className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, 40, 10, 0], y: [0, 20, -10, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[-4rem] top-24 h-80 w-80 rounded-full bg-[color-mix(in_srgb,#FF7A00_12%,transparent)] blur-3xl"
          animate={reduceMotion ? undefined : { x: [0, -30, -10, 0], y: [0, 30, 10, 0], scale: [1, 0.95, 1.06, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-6 sm:py-32">
        <motion.p
          className="text-sm font-medium text-[var(--fg-muted)]"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          AI-Assisted Frontend
        </motion.p>

        <div className="mt-6 w-full max-w-3xl">
          <motion.svg
            viewBox="0 0 860 220"
            className="block h-auto w-full overflow-visible"
            role="img"
            aria-label={profile.name}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
          >
            <defs>
              <style>{`.hero-signature{font-family:'Orbitron',sans-serif;font-size:140px;font-weight:700;letter-spacing:0.04em;}`}</style>
            </defs>

            <motion.text
              x="0"
              y="150"
              className="hero-signature"
              fill="transparent"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1000"
              variants={{
                hidden: { strokeDashoffset: 1000, strokeOpacity: 1 },
                visible: { strokeDashoffset: 0, strokeOpacity: [1, 1, 0] },
              }}
              transition={{
                strokeDashoffset: { duration: 2, ease: 'easeInOut' },
                strokeOpacity: { duration: 2.8, times: [0, 0.72, 1], ease: 'easeOut' },
              }}
              style={{ paintOrder: 'stroke fill' }}
            >
              Stefan
            </motion.text>

            <motion.text
              x="0"
              y="150"
              className="hero-signature"
              fill="#FF7A00"
              stroke="transparent"
              strokeWidth="1.5"
              variants={{
                hidden: { fillOpacity: 0 },
                visible: { fillOpacity: 1 },
              }}
              transition={{ duration: 0.9, delay: 1.9, ease: 'easeOut' }}
            >
              Stefan
            </motion.text>
          </motion.svg>
        </div>

        <motion.p
          className="mt-2 text-base font-medium tracking-wide text-[var(--fg-muted)] sm:text-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduceMotion ? 0 : 2.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Frontend Developer
        </motion.p>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-7 text-[var(--fg-muted)] sm:text-lg"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 2.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.summary}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: reduceMotion ? 0 : 3.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
          >
            Смотреть проекты
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-md border border-[var(--line)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] hover:bg-[var(--bg-surface-2)]"
          >
            Связаться
          </a>
        </motion.div>
      </div>
    </section>
  )
}

