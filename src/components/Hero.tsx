import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'

const nameLetters = Array.from(profile.name)

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#E5E5E5] dark:border-[#27272A]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] dark:opacity-30" />
        <motion.div
          className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-400/10"
          animate={reduceMotion ? undefined : { x: [0, 40, 10, 0], y: [0, 20, -10, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[-4rem] top-24 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-300/10"
          animate={reduceMotion ? undefined : { x: [0, -30, -10, 0], y: [0, 30, 10, 0], scale: [1, 0.95, 1.06, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-5rem] left-1/3 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-400/10"
          animate={reduceMotion ? undefined : { x: [0, 25, -20, 0], y: [0, -20, 10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-6 sm:py-32">
        <motion.p
          className="text-sm font-medium text-[#525252] dark:text-[#A1A1AA]"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.role}
        </motion.p>

        <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true" className="inline-flex flex-wrap">
            {nameLetters.map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                className="inline-block bg-gradient-to-r from-[#111111] via-[#3B82F6] to-[#06B6D4] bg-[length:200%_auto] bg-clip-text text-transparent dark:from-[#F5F5F5] dark:via-[#60A5FA] dark:to-[#22D3EE]"
                initial={reduceMotion ? false : { opacity: 0, y: 28, filter: 'blur(6px)' }}
                animate={
                  reduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, y: 0, filter: 'blur(0px)', backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                }
                transition={{
                  opacity: { duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] },
                  y: { duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] },
                  filter: { duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] },
                  backgroundPosition: { duration: 8, repeat: Infinity, ease: 'linear', delay: 0.6 + index * 0.05 },
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-7 text-[#525252] sm:text-lg dark:text-[#A1A1AA]"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.summary}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Смотреть проекты
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-md border border-[#E5E5E5] px-4 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#F5F5F5] dark:border-[#27272A] dark:text-[#EDEDED] dark:hover:bg-[#18181B]"
          >
            Связаться
          </a>
        </motion.div>
      </div>
    </section>
  )
}
