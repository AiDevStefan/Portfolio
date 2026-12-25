import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Variant = 'projects' | 'process' | 'skills' | 'contact'

type Point = { x: number; y: number }

type FlowLine = {
  id: number
  d: string
  width: number
  opacity: number
  pulse: {
    color: string
    dash: number
    gap: number
    dur: number
    delay: number
    reverse: boolean
    thinOpacity: number
  }
}

function smoothPath(points: Point[]) {
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }
  return d
}

function smoothClosedPath(points: Point[]) {
  const n = points.length
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`
  for (let i = 0; i < n; i += 1) {
    const p0 = points[(i - 1 + n) % n]
    const p1 = points[i]
    const p2 = points[(i + 1) % n]
    const p3 = points[(i + 2) % n]
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }
  return `${d} Z`
}

const ACCENT = 'var(--accent)'
const ORANGE = '#FF5C00'

const NOISE_CLASS =
  "absolute inset-0 opacity-[0.04] [background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22 viewBox=%220 0 160 160%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3CfeColorMatrix type=%22saturate%22 values=%220%22/%3E%3C/filter%3E%3Crect width=%22160%22 height=%22160%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]"

const ORANGE_GLOW_CLASS = 'rounded-full bg-[radial-gradient(circle,rgba(255,92,0,0.17),transparent_66%)]'
const ACCENT_GLOW_CLASS =
  'rounded-full bg-[radial-gradient(circle,rgba(111,125,230,0.16),transparent_66%)] dark:bg-[radial-gradient(circle,rgba(149,161,249,0.2),transparent_66%)]'

const PROJECTS_LINES: FlowLine[] = Array.from({ length: 11 }, (_, i) => {
  const base = -430 + i * 132
  const phase = i * 0.85
  const amplitude = 30 + (i % 3) * 10
  const points: Point[] = []
  for (let x = -240; x <= 1680; x += 120) {
    points.push({
      x,
      y: base + 0.26 * x + Math.sin(x / 340 + phase) * amplitude + Math.sin(x / 145 + phase * 1.6) * 9,
    })
  }
  return {
    id: i,
    d: smoothPath(points),
    width: 0.8 + (i % 3) * 0.25,
    opacity: 0.1 + (i % 4) * 0.02,
    pulse: {
      color: i % 3 === 1 ? ORANGE : ACCENT,
      dash: 28 + (i % 4) * 16,
      gap: 300 + (i % 3) * 80,
      dur: 14 + (i % 4) * 4.5,
      delay: i * 0.8,
      reverse: i % 2 === 1,
      thinOpacity: 0.32,
    },
  }
})

const PROCESS_CENTER = { x: 1130, y: 430 }
const PROCESS_RINGS: FlowLine[] = [110, 220, 345, 480, 625, 780, 940].map((radius, i) => {
  const points: Point[] = []
  for (let k = 0; k < 28; k += 1) {
    const angle = (k / 28) * Math.PI * 2
    const wobble = 1 + Math.sin(angle * 3 + i * 0.9) * 0.07 + Math.cos(angle * 5 - i * 0.6) * 0.035
    points.push({
      x: PROCESS_CENTER.x + Math.cos(angle) * radius * wobble,
      y: PROCESS_CENTER.y + Math.sin(angle) * radius * wobble * 0.86,
    })
  }
  return {
    id: i,
    d: smoothClosedPath(points),
    width: 0.75 + (i % 3) * 0.22,
    opacity: 0.11 + ((i * 2) % 3) * 0.018,
    pulse: {
      color: i % 3 === 1 ? ORANGE : ACCENT,
      dash: 2.5,
      gap: 82 + (i % 3) * 22,
      dur: 20 + (i % 4) * 4,
      delay: i * 1.3,
      reverse: false,
      thinOpacity: 0.3,
    },
  }
})

const SKILLS_LINES: FlowLine[] = Array.from({ length: 9 }, (_, i) => {
  const base = 68 + i * 98
  const phase = i * 0.72
  const amplitude = 26 + (i % 3) * 9
  const points: Point[] = []
  for (let x = -240; x <= 1680; x += 120) {
    points.push({
      x,
      y: base + Math.sin(x / 350 + phase) * amplitude + Math.cos(x / 190 + phase * 1.3) * 7,
    })
  }
  return {
    id: i,
    d: smoothPath(points),
    width: 0.7 + (i % 3) * 0.2,
    opacity: 0.09 + (i % 3) * 0.022,
    pulse: {
      color: i % 4 === 2 ? ORANGE : ACCENT,
      dash: 2.5,
      gap: 130 + (i % 3) * 40,
      dur: 11 + (i % 4) * 3.5,
      delay: i * 0.7,
      reverse: i % 2 === 1,
      thinOpacity: 0.3,
    },
  }
})

const CONTACT_CENTER = { x: 1360, y: 440 }
const CONTACT_RINGS = [70, 140, 220, 310, 410, 520, 640, 770, 900]

const CONTACT_PULSES = [
  { id: 0, color: ACCENT, dur: 13, delay: 0 },
  { id: 1, color: ORANGE, dur: 16, delay: 4.5 },
  { id: 2, color: ACCENT, dur: 19, delay: 9 },
]

function WaveLines({
  lines,
  reduceMotion,
}: {
  lines: FlowLine[]
  reduceMotion: boolean | null
}) {
  return (
    <>
      {lines.map((line) => (
        <path
          key={line.id}
          d={line.d}
          fill="none"
          stroke={ACCENT}
          strokeWidth={line.width}
          strokeOpacity={line.opacity}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {!reduceMotion &&
        lines.map((line) => {
          const period = line.pulse.dash + line.pulse.gap
          const end = line.pulse.reverse ? period : -period
          return (
            <g key={`pulse-${line.id}`}>
              <path
                d={line.d}
                fill="none"
                stroke={line.pulse.color}
                strokeWidth="4.5"
                strokeOpacity="0.04"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                strokeDasharray={`${line.pulse.dash} ${line.pulse.gap}`}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to={end}
                  dur={`${line.pulse.dur}s`}
                  begin={`${line.pulse.delay}s`}
                  repeatCount="indefinite"
                />
              </path>
              <path
                d={line.d}
                fill="none"
                stroke={line.pulse.color}
                strokeWidth="1.35"
                strokeOpacity={line.pulse.thinOpacity}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                strokeDasharray={`${line.pulse.dash} ${line.pulse.gap}`}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to={end}
                  dur={`${line.pulse.dur}s`}
                  begin={`${line.pulse.delay}s`}
                  repeatCount="indefinite"
                />
              </path>
            </g>
          )
        })}
    </>
  )
}

function ProjectsBackdrop({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <>
      <div className={`absolute -right-24 -top-28 size-[30rem] ${ORANGE_GLOW_CLASS}`} />
      <div className={`absolute -bottom-32 -left-24 size-[28rem] ${ACCENT_GLOW_CLASS}`} />
      <motion.div
        className="absolute -inset-[5%]"
        animate={reduceMotion ? undefined : { x: [0, 22, 0], y: [0, -16, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <WaveLines lines={PROJECTS_LINES} reduceMotion={reduceMotion} />
        </svg>
      </motion.div>
    </>
  )
}

function ProcessBackdrop({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <>
      <div className={`absolute -right-24 -top-24 size-[32rem] ${ACCENT_GLOW_CLASS}`} />
      <div className={`absolute -bottom-28 -left-20 size-[28rem] ${ORANGE_GLOW_CLASS}`} />
      <div className="absolute -inset-[5%]">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <g>
            {!reduceMotion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${PROCESS_CENTER.x} ${PROCESS_CENTER.y}`}
                to={`360 ${PROCESS_CENTER.x} ${PROCESS_CENTER.y}`}
                dur="160s"
                repeatCount="indefinite"
              />
            )}
            <WaveLines lines={PROCESS_RINGS} reduceMotion={reduceMotion} />
          </g>
        </svg>
      </div>
    </>
  )
}

function SkillsBackdrop({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <>
      <div className={`absolute -left-24 -top-24 size-[28rem] ${ORANGE_GLOW_CLASS}`} />
      <div className={`absolute -bottom-28 -right-24 size-[30rem] ${ACCENT_GLOW_CLASS}`} />
      <motion.div
        className="absolute -inset-[5%]"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, -12, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <WaveLines lines={SKILLS_LINES} reduceMotion={reduceMotion} />
        </svg>
      </motion.div>
    </>
  )
}

function ContactBackdrop({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <>
      <div className={`absolute -left-24 -top-24 size-[30rem] ${ACCENT_GLOW_CLASS}`} />
      <div className={`absolute -bottom-28 -right-20 size-[30rem] ${ORANGE_GLOW_CLASS}`} />
      <div className="absolute -inset-[5%]">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <g>
            {!reduceMotion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${CONTACT_CENTER.x} ${CONTACT_CENTER.y}`}
                to={`360 ${CONTACT_CENTER.x} ${CONTACT_CENTER.y}`}
                dur="180s"
                repeatCount="indefinite"
              />
            )}
            <circle
              cx={CONTACT_CENTER.x}
              cy={CONTACT_CENTER.y}
              r="310"
              fill="none"
              stroke={ACCENT}
              strokeWidth="1.1"
              strokeOpacity="0.22"
              strokeDasharray="4 18 42 18"
            />
            <circle
              cx={CONTACT_CENTER.x}
              cy={CONTACT_CENTER.y}
              r="640"
              fill="none"
              stroke={ACCENT}
              strokeWidth="1"
              strokeOpacity="0.18"
              strokeDasharray="2 14 30 20"
            />
          </g>

          {CONTACT_RINGS.map((radius, index) => (
            <circle
              key={radius}
              cx={CONTACT_CENTER.x}
              cy={CONTACT_CENTER.y}
              r={radius}
              fill="none"
              stroke={ACCENT}
              strokeWidth={0.8 + (index % 3) * 0.2}
              strokeOpacity={0.1 + ((index * 2) % 3) * 0.02}
            />
          ))}

          {!reduceMotion &&
            CONTACT_PULSES.map((pulse) => (
              <circle
                key={pulse.id}
                cx={CONTACT_CENTER.x}
                cy={CONTACT_CENTER.y}
                r="60"
                fill="none"
                stroke={pulse.color}
                strokeWidth="1.5"
                opacity="0"
              >
                <animate
                  attributeName="r"
                  values="60;960"
                  dur={`${pulse.dur}s`}
                  begin={`${pulse.delay}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;0.32;0.16;0"
                  keyTimes="0;0.18;0.72;1"
                  dur={`${pulse.dur}s`}
                  begin={`${pulse.delay}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
        </svg>
      </div>
    </>
  )
}

const backdrops: Record<Variant, (props: { reduceMotion: boolean | null }) => ReactNode> = {
  projects: ProjectsBackdrop,
  process: ProcessBackdrop,
  skills: SkillsBackdrop,
  contact: ContactBackdrop,
}

export default function SectionBackground({ variant }: { variant: Variant }) {
  const reduceMotion = useReducedMotion()
  const Backdrop = backdrops[variant]

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Backdrop reduceMotion={reduceMotion} />
      <div className={NOISE_CLASS} />
    </div>
  )
}
