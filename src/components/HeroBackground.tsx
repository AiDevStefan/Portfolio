import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Line = {
  id: number
  d: string
  duration: number
  delay: number
}

const VIEWBOX = 1000
const ANGLE_BASES = [0, 45, 90, 135]

function buildLine(index: number, total: number): Line {
  const group = index % ANGLE_BASES.length
  const position = Math.floor(index / ANGLE_BASES.length)
  const perGroup = Math.ceil(total / ANGLE_BASES.length)

  const angle = ((ANGLE_BASES[group] + (Math.random() - 0.5) * 24) * Math.PI) / 180
  const ux = Math.cos(angle)
  const uy = Math.sin(angle)
  const nx = -uy
  const ny = ux

  const spread = 320
  const offset = (position - (perGroup - 1) / 2) * spread + (Math.random() - 0.5) * 60
  const half = 800
  const amplitude = 45 + Math.random() * 70
  const steps = 6

  const anchors: { x: number; y: number }[] = []
  let wave = 0

  for (let step = 0; step <= steps; step += 1) {
    if (step > 0) {
      wave += (Math.random() - 0.5) * 2 * amplitude
      wave = Math.max(-170, Math.min(170, wave))
    }
    const along = -half + (2 * half * step) / steps
    anchors.push({
      x: 500 + ux * along + nx * (offset + wave),
      y: 500 + uy * along + ny * (offset + wave),
    })
  }

  let d = `M ${anchors[0].x.toFixed(1)} ${anchors[0].y.toFixed(1)}`
  for (let i = 0; i < anchors.length - 1; i += 1) {
    const p0 = anchors[i - 1] ?? anchors[i]
    const p1 = anchors[i]
    const p2 = anchors[i + 1]
    const p3 = anchors[i + 2] ?? p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }

  return {
    id: index,
    d,
    duration: 10 + Math.random() * 5,
    delay: Math.random() * 8,
  }
}

export default function HeroBackground() {
  const reduceMotion = useReducedMotion()
  const lines = useMemo(() => Array.from({ length: 12 }, (_, i) => buildLine(i, 12)), [])

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {lines.map((line) => (
          <motion.path
            key={line.id}
            d={line.d}
            fill="none"
            stroke="#95A1F9"
            strokeWidth="1"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={reduceMotion ? false : { opacity: 0.05 }}
            animate={reduceMotion ? { opacity: 0.1 } : { opacity: [0.05, 0.15] }}
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: line.duration,
                    delay: line.delay,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                  }
            }
          />
        ))}
      </svg>
    </div>
  )
}
