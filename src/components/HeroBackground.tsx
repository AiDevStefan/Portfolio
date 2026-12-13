import { motion, useReducedMotion } from 'framer-motion'

const lines = [
  'M -60 140 C 120 40 320 260 560 180 S 860 40 1080 140',
  'M -80 320 C 120 240 340 430 600 330 S 900 220 1100 320',
  'M -60 520 C 160 430 360 640 640 520 S 920 390 1080 500',
  'M -40 760 C 220 640 420 860 700 720 S 940 620 1100 700',
  'M 120 -60 C 180 160 340 320 500 500 S 740 760 860 1080',
  'M 820 -60 C 760 180 600 340 460 520 S 260 760 160 1080',
  'M -100 900 Q 220 760 520 900 T 1120 860',
]

const pcbTraces = [
  { d: 'M -20 90 L 120 90 L 170 140 L 320 140 L 360 100 L 470 100', delay: 2.1, visible: 2.6, gap: 7.2 },
  { d: 'M 1040 120 L 900 120 L 850 170 L 700 170 L 650 120', delay: 2.6, visible: 2.4, gap: 8.4 },
  { d: 'M -20 360 L 90 360 L 140 310 L 260 310 L 320 370 L 420 370', delay: 2.9, visible: 2.5, gap: 7.8 },
  { d: 'M 1060 420 L 900 420 L 850 470 L 720 470 L 670 420', delay: 3.2, visible: 2.3, gap: 9.0 },
  { d: 'M 620 40 L 620 140 L 670 190 L 780 190 L 830 140', delay: 2.4, visible: 2.7, gap: 8.0 },
  { d: 'M -20 760 L 120 760 L 170 710 L 320 710 L 360 670 L 520 670', delay: 3.4, visible: 2.4, gap: 7.5 },
  { d: 'M 1080 820 L 900 820 L 850 770 L 700 770 L 640 830 L 520 830', delay: 2.8, visible: 2.8, gap: 8.6 },
  { d: 'M -20 920 L 160 920 L 220 860 L 420 860', delay: 3.6, visible: 2.2, gap: 9.4 },
  { d: 'M 1080 940 L 860 940 L 800 880 L 620 880 L 560 940', delay: 3.0, visible: 2.6, gap: 7.0 },
]

const pcbNodes = [
  { cx: 320, cy: 140, delay: 2.3, gap: 7.2 },
  { cx: 700, cy: 170, delay: 2.8, gap: 8.4 },
  { cx: 260, cy: 310, delay: 3.1, gap: 7.8 },
  { cx: 850, cy: 470, delay: 3.4, gap: 9.0 },
  { cx: 780, cy: 190, delay: 2.6, gap: 8.0 },
  { cx: 320, cy: 710, delay: 3.6, gap: 7.5 },
  { cx: 700, cy: 770, delay: 3.0, gap: 8.6 },
  { cx: 420, cy: 860, delay: 3.8, gap: 9.4 },
  { cx: 620, cy: 880, delay: 3.2, gap: 7.0 },
]

const particles = [
  { left: '6%', top: '18%', size: 1.5, color: '#FF5C00', dx: 70, dy: -30, duration: 22, delay: 0 },
  { left: '14%', top: '62%', size: 1, color: '#95A1F9', dx: -50, dy: 40, duration: 24, delay: 0.2 },
  { left: '22%', top: '34%', size: 1.5, color: '#FF5C00', dx: 40, dy: 60, duration: 26, delay: 0.4 },
  { left: '30%', top: '78%', size: 1, color: '#FF5C00', dx: 60, dy: -40, duration: 23, delay: 0.1 },
  { left: '38%', top: '16%', size: 1, color: '#95A1F9', dx: -40, dy: 50, duration: 25, delay: 0.5 },
  { left: '46%', top: '58%', size: 1.5, color: '#FF5C00', dx: 55, dy: -35, duration: 21, delay: 0.3 },
  { left: '54%', top: '26%', size: 1, color: '#95A1F9', dx: -60, dy: 35, duration: 27, delay: 0.6 },
  { left: '62%', top: '72%', size: 1.5, color: '#FF5C00', dx: 45, dy: -55, duration: 24, delay: 0.25 },
  { left: '70%', top: '40%', size: 1, color: '#95A1F9', dx: -35, dy: 45, duration: 22, delay: 0.45 },
  { left: '78%', top: '14%', size: 1.5, color: '#FF5C00', dx: 50, dy: 30, duration: 28, delay: 0.15 },
  { left: '86%', top: '64%', size: 1, color: '#95A1F9', dx: -55, dy: -35, duration: 23, delay: 0.35 },
  { left: '92%', top: '30%', size: 1, color: '#FF5C00', dx: -40, dy: 60, duration: 26, delay: 0.55 },
  { left: '10%', top: '84%', size: 1, color: '#95A1F9', dx: 35, dy: -45, duration: 25, delay: 0.7 },
  { left: '18%', top: '48%', size: 1, color: '#FF5C00', dx: 65, dy: 20, duration: 20, delay: 0.12 },
  { left: '34%', top: '44%', size: 1.5, color: '#95A1F9', dx: -45, dy: -30, duration: 24, delay: 0.32 },
  { left: '50%', top: '82%', size: 1, color: '#FF5C00', dx: 30, dy: -60, duration: 27, delay: 0.52 },
  { left: '58%', top: '10%', size: 1, color: '#95A1F9', dx: -50, dy: 40, duration: 23, delay: 0.22 },
  { left: '66%', top: '54%', size: 1.5, color: '#FF5C00', dx: 40, dy: -40, duration: 21, delay: 0.42 },
  { left: '74%', top: '86%', size: 1, color: '#95A1F9', dx: -30, dy: -50, duration: 26, delay: 0.62 },
  { left: '82%', top: '48%', size: 1, color: '#FF5C00', dx: -60, dy: 25, duration: 24, delay: 0.28 },
  { left: '26%', top: '10%', size: 1, color: '#FF5C00', dx: 45, dy: 45, duration: 28, delay: 0.38 },
  { left: '90%', top: '76%', size: 1.5, color: '#95A1F9', dx: -35, dy: -35, duration: 22, delay: 0.48 },
]

export default function HeroBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <g>
          {lines.map((d, index) => {
            const drawDelay = index * 0.15
            const floatDuration = 9 + (index % 3)
            return (
              <motion.g
                key={`line-g-${index}`}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        x: [0, index % 2 === 0 ? 8 : -8, index % 2 === 0 ? -5 : 5, 0],
                        y: [0, index % 3 === 0 ? -6 : 6, index % 3 === 0 ? 8 : -8, 0],
                      }
                }
                transition={{
                  duration: floatDuration,
                  delay: 1.5 + drawDelay,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              >
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#95A1F9"
                  strokeWidth="1"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.18 }}
                  transition={{ duration: 1.5, delay: drawDelay, ease: 'easeInOut' }}
                />
              </motion.g>
            )
          })}
        </g>

        <g>
          {lines.map((d, index) => {
            const drawDelay = index * 0.15
            const breath = 2.8 + (index % 4) * 0.45
            const floatDuration = 9 + (index % 3)
            return (
              <motion.g
                key={`pulse-g-${index}`}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        x: [0, index % 2 === 0 ? 8 : -8, index % 2 === 0 ? -5 : 5, 0],
                        y: [0, index % 3 === 0 ? -6 : 6, index % 3 === 0 ? 8 : -8, 0],
                      }
                }
                transition={{
                  duration: floatDuration,
                  delay: 1.5 + drawDelay,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              >
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#B3BDFB"
                  strokeWidth="1"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="12 320"
                  style={{ filter: 'drop-shadow(0 0 4px rgba(149,161,249,0.75))' }}
                  initial={reduceMotion ? false : { strokeDashoffset: 0, opacity: 0 }}
                  animate={
                    reduceMotion
                      ? { strokeDashoffset: 0, opacity: 0.45 }
                      : { strokeDashoffset: [0, -360], opacity: [0, 0.35, 0.7, 0.4] }
                  }
                  transition={{
                    strokeDashoffset: { duration: 12 + index * 0.8, delay: 4.2 + drawDelay * 0.3, repeat: Infinity, ease: 'linear' },
                    opacity: { duration: breath, delay: 4.2 + drawDelay * 0.3, repeat: Infinity, ease: 'easeInOut' },
                  }}
                />
              </motion.g>
            )
          })}
        </g>

        <g>
          {pcbTraces.map((trace, index) => (
            <motion.path
              key={`pcb-${index}`}
              d={trace.d}
              fill="none"
              stroke="#95A1F9"
              strokeWidth="1"
              strokeLinecap="square"
              vectorEffect="non-scaling-stroke"
              initial={reduceMotion ? false : { opacity: 0, pathLength: 0.15 }}
              animate={
                reduceMotion
                  ? { opacity: 0.09, pathLength: 1 }
                  : { opacity: [0, 0.1, 0.1, 0], pathLength: [0.2, 1, 1, 1] }
              }
              transition={{
                duration: trace.visible + 1.2,
                delay: trace.delay,
                times: [0, 0.18, 0.72, 1],
                repeat: Infinity,
                repeatDelay: trace.gap,
                ease: 'easeInOut',
              }}
            />
          ))}
          {pcbNodes.map((node, index) => (
            <motion.rect
              key={`node-${index}`}
              x={node.cx - 2}
              y={node.cy - 2}
              width="4"
              height="4"
              fill="none"
              stroke="#95A1F9"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
              animate={reduceMotion ? { opacity: 0.1, scale: 1 } : { opacity: [0, 0.14, 0.14, 0], scale: [0.6, 1, 1, 0.8] }}
              transition={{
                duration: 2.6,
                delay: node.delay,
                times: [0, 0.2, 0.75, 1],
                repeat: Infinity,
                repeatDelay: node.gap,
                ease: 'easeInOut',
              }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          ))}
        </g>
      </svg>

      {particles.map((p, index) => (
        <motion.span
          key={`p-${index}`}
          className="absolute block"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 3px ${p.color}`,
          }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
          animate={
            reduceMotion
              ? { opacity: 0.1, scale: 1 }
              : {
                  x: [0, p.dx, p.dx * -0.4, 0],
                  y: [0, p.dy, p.dy * -0.6, 0],
                  opacity: [0, 0.14, 0.1, 0.13],
                  scale: [0.6, 1, 0.9, 1],
                }
          }
          transition={{
            duration: p.duration,
            delay: 1 + p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
