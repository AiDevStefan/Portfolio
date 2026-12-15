import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Wave = {
  id: number
  d: string
  width: number
  opacity: number
  dur: number
  offset: number
  color: string
}

const VIEWBOX = 1000
const DASH = 2
const GAP = 220
const PATTERN = DASH + GAP

function buildWave(index: number, total: number): Wave {
  const baseY = 100 + (800 * index) / (total - 1)
  const slope = (Math.random() - 0.5) * 220
  const amplitude = 50 + Math.random() * 90
  const anchors: { x: number; y: number }[] = []
  let current = baseY + (Math.random() - 0.5) * 50

  anchors.push({ x: -200, y: current })
  const steps = 5
  for (let step = 1; step <= steps; step += 1) {
    const x = -200 + (1400 * step) / steps
    current += slope / steps + (Math.random() - 0.5) * 2 * amplitude
    current = Math.max(-20, Math.min(1020, current))
    anchors.push({ x, y: current })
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
    width: 0.5 + Math.random(),
    opacity: 0.05 + Math.random() * 0.03,
    dur: 18 + Math.random() * 18,
    offset: PATTERN * 7,
    color: Math.random() > 0.5 ? '#FFFFFF' : '#B3BDFB',
  }
}

export default function HeroBackground() {
  const reduceMotion = useReducedMotion()
  const waves = useMemo(() => Array.from({ length: 8 }, (_, i) => buildWave(i, 8)), [])

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: '120vmax',
          height: '120vmax',
          marginLeft: '-60vmax',
          marginTop: '-60vmax',
        }}
        animate={
          reduceMotion
            ? undefined
            : { rotate: 360, scale: [0.95, 1.05, 0.95] }
        }
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: 'linear' },
          scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {waves.map((wave) => (
            <path
              key={wave.id}
              d={wave.d}
              fill="none"
              stroke="#95A1F9"
              strokeWidth={wave.width}
              strokeOpacity={wave.opacity}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {!reduceMotion &&
            waves.map((wave) => {
              const seconds = wave.dur.toFixed(2)
              return (
                <g key={`pulse-${wave.id}`}>
                  <path
                    d={wave.d}
                    fill="none"
                    stroke="#95A1F9"
                    strokeWidth="6"
                    strokeOpacity="0.02"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray={`${DASH} ${GAP}`}
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to={`-${wave.offset}`}
                      dur={`${seconds}s`}
                      repeatCount="indefinite"
                    />
                  </path>
                  <path
                    d={wave.d}
                    fill="none"
                    stroke="#95A1F9"
                    strokeWidth="2.5"
                    strokeOpacity="0.08"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray={`${DASH} ${GAP}`}
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to={`-${wave.offset}`}
                      dur={`${seconds}s`}
                      repeatCount="indefinite"
                    />
                  </path>
                  <path
                    d={wave.d}
                    fill="none"
                    stroke={wave.color}
                    strokeWidth="1.2"
                    strokeOpacity="0.35"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray={`${DASH} ${GAP}`}
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to={`-${wave.offset}`}
                      dur={`${seconds}s`}
                      repeatCount="indefinite"
                    />
                  </path>
                </g>
              )
            })}
        </svg>
      </motion.div>
    </div>
  )
}

