import { motion, useReducedMotion } from 'framer-motion'

const lines = [
  'M -80 260 C 180 210 420 210 700 260 S 980 310 1120 260',
  'M -80 360 C 200 310 440 310 720 360 S 980 410 1120 360',
  'M -80 470 C 220 420 460 420 740 470 S 980 520 1120 470',
  'M -80 590 C 240 540 480 540 760 590 S 980 640 1120 590',
]

const pcbTraces = [
  { d: 'M -20 860 L 120 860 L 170 810 L 320 810 L 360 850 L 500 850', delay: 2.2, visible: 2.6, gap: 8.5 },
  { d: 'M 1080 900 L 920 900 L 870 850 L 720 850 L 660 900 L 560 900', delay: 2.8, visible: 2.4, gap: 9.5 },
  { d: 'M -20 120 L 80 120 L 130 170 L 240 170', delay: 3.2, visible: 2.2, gap: 10.5 },
  { d: 'M 1060 140 L 940 140 L 890 190 L 760 190', delay: 3.6, visible: 2.3, gap: 11.0 },
  { d: 'M 20 -20 L 20 120 L 70 170 L 70 260', delay: 4.0, visible: 2.1, gap: 10.0 },
  { d: 'M 980 -20 L 980 120 L 930 170 L 930 260', delay: 4.4, visible: 2.1, gap: 10.8 },
]

const pcbNodes = [
  { cx: 320, cy: 810, delay: 2.4, gap: 8.5 },
  { cx: 720, cy: 850, delay: 3.0, gap: 9.5 },
  { cx: 240, cy: 170, delay: 3.4, gap: 10.5 },
  { cx: 760, cy: 190, delay: 3.8, gap: 11.0 },
  { cx: 70, cy: 260, delay: 4.2, gap: 10.0 },
  { cx: 930, cy: 260, delay: 4.6, gap: 10.8 },
]

const particles = [
  { left: '8%', top: '20%', size: 1.5, color: '#95A1F9' },
  { left: '16%', top: '68%', size: 1, color: '#FF5C00' },
  { left: '24%', top: '38%', size: 1.5, color: '#95A1F9' },
  { left: '34%', top: '14%', size: 1, color: '#FF5C00' },
  { left: '42%', top: '76%', size: 1.5, color: '#95A1F9' },
  { left: '52%', top: '28%', size: 1, color: '#95A1F9' },
  { left: '60%', top: '64%', size: 1.5, color: '#FF5C00' },
  { left: '68%', top: '18%', size: 1, color: '#95A1F9' },
  { left: '76%', top: '52%', size: 1.5, color: '#95A1F9' },
  { left: '84%', top: '30%', size: 1, color: '#FF5C00' },
  { left: '90%', top: '72%', size: 1.5, color: '#95A1F9' },
  { left: '12%', top: '84%', size: 1, color: '#95A1F9' },
  { left: '48%', top: '12%', size: 1, color: '#FF5C00' },
  { left: '72%', top: '82%', size: 1, color: '#95A1F9' },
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
            const drawDelay = index * 0.18
            const floatDuration = 10 + index
            return (
              <motion.g
                key={`line-g-${index}`}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        x: [0, 6, -4, 0],
                        y: [0, index % 2 === 0 ? -5 : 5, index % 2 === 0 ? 4 : -4, 0],
                      }
                }
                transition={{
                  duration: floatDuration,
                  delay: 1.4 + drawDelay,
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
                  animate={{ pathLength: 1, opacity: 0.16 }}
                  transition={{ duration: 1.5, delay: drawDelay, ease: 'easeInOut' }}
                />
              </motion.g>
            )
          })}
        </g>

        <g>
          {lines.map((d, index) => {
            const drawDelay = index * 0.18
            const breath = 2.8 + (index % 3) * 0.4
            const floatDuration = 10 + index
            return (
              <motion.g
                key={`pulse-g-${index}`}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        x: [0, 6, -4, 0],
                        y: [0, index % 2 === 0 ? -5 : 5, index % 2 === 0 ? 4 : -4, 0],
                      }
                }
                transition={{
                  duration: floatDuration,
                  delay: 1.4 + drawDelay,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                }}
              >
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#B3BDFB"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="14 360"
                  style={{ filter: 'drop-shadow(0 0 3px rgba(149,161,249,0.45))' }}
                  initial={reduceMotion ? false : { strokeDashoffset: 0, opacity: 0 }}
                  animate={
                    reduceMotion
                      ? { strokeDashoffset: 0, opacity: 0.35 }
                      : { strokeDashoffset: [0, -380], opacity: [0, 0.25, 0.5, 0.3] }
                  }
                  transition={{
                    strokeDashoffset: { duration: 13 + index, delay: 4.2 + drawDelay * 0.3, repeat: Infinity, ease: 'linear' },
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
              initial={reduceMotion ? false : { opacity: 0, pathLength: 0.2 }}
              animate={
                reduceMotion
                  ? { opacity: 0.05, pathLength: 1 }
                  : { opacity: [0, 0.05, 0.05, 0], pathLength: [0.2, 1, 1, 1] }
              }
              transition={{
                duration: trace.visible + 1.2,
                delay: trace.delay,
                times: [0, 0.2, 0.75, 1],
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
              initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={reduceMotion ? { opacity: 0.06, scale: 1 } : { opacity: [0, 0.08, 0.08, 0], scale: [0.7, 1, 1, 0.85] }}
              transition={{
                duration: 2.4,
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
        <span
          key={`p-${index}`}
          className="absolute block"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: 0.15,
          }}
        />
      ))}
    </div>
  )
}
