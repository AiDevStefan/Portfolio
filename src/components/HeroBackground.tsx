import { motion, useReducedMotion } from 'framer-motion'

type Particle = {
  left: number
  top: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
  tone: 'orange' | 'accent'
}

const PARTICLES: Particle[] = [
  { left: 6, top: 28, size: 3, duration: 9, delay: 0, drift: 16, opacity: 0.5, tone: 'orange' },
  { left: 12, top: 72, size: 2, duration: 11, delay: 1.2, drift: 12, opacity: 0.4, tone: 'accent' },
  { left: 19, top: 16, size: 2, duration: 8, delay: 2.4, drift: 18, opacity: 0.45, tone: 'accent' },
  { left: 27, top: 84, size: 3, duration: 10, delay: 0.6, drift: 14, opacity: 0.35, tone: 'orange' },
  { left: 35, top: 12, size: 2, duration: 12, delay: 3.1, drift: 20, opacity: 0.5, tone: 'accent' },
  { left: 43, top: 68, size: 2, duration: 9.5, delay: 1.8, drift: 13, opacity: 0.35, tone: 'orange' },
  { left: 51, top: 24, size: 3, duration: 13, delay: 0.4, drift: 18, opacity: 0.4, tone: 'accent' },
  { left: 58, top: 82, size: 2, duration: 8.5, delay: 2.7, drift: 15, opacity: 0.45, tone: 'orange' },
  { left: 65, top: 10, size: 2, duration: 10.5, delay: 1.4, drift: 16, opacity: 0.4, tone: 'accent' },
  { left: 73, top: 64, size: 3, duration: 12, delay: 3.6, drift: 20, opacity: 0.38, tone: 'orange' },
  { left: 79, top: 30, size: 2, duration: 9, delay: 0.9, drift: 14, opacity: 0.5, tone: 'accent' },
  { left: 86, top: 76, size: 2, duration: 11.5, delay: 2.1, drift: 16, opacity: 0.35, tone: 'accent' },
  { left: 92, top: 18, size: 3, duration: 10, delay: 1.1, drift: 18, opacity: 0.45, tone: 'orange' },
  { left: 96, top: 56, size: 2, duration: 8, delay: 3.2, drift: 12, opacity: 0.4, tone: 'accent' },
  { left: 15, top: 48, size: 2, duration: 12.5, delay: 4, drift: 17, opacity: 0.3, tone: 'orange' },
  { left: 48, top: 44, size: 2, duration: 14, delay: 2.2, drift: 14, opacity: 0.35, tone: 'accent' },
  { left: 68, top: 38, size: 2, duration: 9.8, delay: 3.9, drift: 20, opacity: 0.3, tone: 'orange' },
  { left: 88, top: 44, size: 2, duration: 11.2, delay: 1.7, drift: 15, opacity: 0.35, tone: 'accent' },
]

export default function HeroBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_78%_72%_at_50%_46%,#000_18%,transparent_78%)]">
        <div className="hero-grid-pan absolute -inset-8 [background-image:radial-gradient(rgba(24,24,29,0.16)_1px,transparent_1px)] [background-size:26px_26px] dark:[background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)]" />
      </div>

      <motion.div
        className="absolute -left-28 top-[16%] size-[26rem] rounded-full bg-[#FF5C00]/20 blur-[110px] dark:bg-[#FF5C00]/25"
        animate={reduceMotion ? undefined : { x: [0, 46, 0], y: [0, -28, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-32 -top-28 size-[34rem] rounded-full bg-[var(--accent)]/25 blur-[130px]"
        animate={reduceMotion ? undefined : { x: [0, -44, 0], y: [0, 36, 0], scale: [1.05, 0.94, 1.05] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-12rem] left-[38%] size-[24rem] rounded-full bg-[var(--accent)]/15 blur-[120px] dark:bg-[var(--accent)]/20"
        animate={reduceMotion ? undefined : { x: [0, 36, 0], y: [0, -24, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute right-[-11rem] top-1/2 aspect-square w-[48rem] -translate-y-1/2 sm:right-[-9rem] sm:w-[60rem]">
        <motion.svg
          viewBox="0 0 800 800"
          className="absolute inset-0 h-full w-full"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="400" cy="400" r="398" fill="none" stroke="var(--accent)" strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="400" cy="400" r="310" fill="none" stroke="#FF5C00" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="5 16" strokeLinecap="round" />
          <circle cx="400" cy="2" r="4.5" fill="#FF5C00" fillOpacity="0.9" />
          <circle cx="400" cy="90" r="2.5" fill="var(--accent)" fillOpacity="0.9" />
        </motion.svg>
        <motion.svg
          viewBox="0 0 800 800"
          className="absolute inset-0 h-full w-full"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="400" cy="400" r="230" fill="none" stroke="var(--accent)" strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="400" cy="170" r="3.5" fill="var(--accent)" fillOpacity="0.85" />
          <circle cx="560" cy="255" r="2.5" fill="#FF5C00" fillOpacity="0.8" />
        </motion.svg>
        <div className="absolute inset-[21%] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,92,0,0.12),transparent_65%)] blur-2xl" />
      </div>

      <motion.div
        className="absolute inset-y-0 left-0 w-[42%] -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,92,0,0.08),rgba(149,161,249,0.07),transparent)] blur-2xl"
        animate={reduceMotion ? undefined : { x: ['-55vw', '135vw'] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2.5 }}
      />

      {PARTICLES.map((particle, index) => (
        <motion.span
          key={index}
          className={`absolute rounded-full ${
            particle.tone === 'orange'
              ? 'bg-[#FF5C00] shadow-[0_0_12px_rgba(255,92,0,0.8)]'
              : 'bg-[var(--accent)] shadow-[0_0_12px_rgba(149,161,249,0.65)]'
          }`}
          style={{ left: `${particle.left}%`, top: `${particle.top}%`, width: particle.size, height: particle.size }}
          initial={{ opacity: particle.opacity }}
          animate={
            reduceMotion
              ? { opacity: particle.opacity }
              : {
                  y: [0, -particle.drift, 0],
                  x: [0, particle.drift * 0.35, 0],
                  opacity: [particle.opacity * 0.35, particle.opacity, particle.opacity * 0.35],
                }
          }
          transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
