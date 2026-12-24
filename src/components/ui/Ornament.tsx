import { useId } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/** Қошқар мүйіз: қазақ оюының негізгі өрнегі, бір қатар болып қайталанады. */
export function OrnamentBand({ className = '' }: { className?: string }) {
  const id = useId()
  return (
    <svg className={`block h-10 w-full ${className}`} aria-hidden>
      <defs>
        <pattern id={id} width="80" height="40" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M40 38V20C40 6 17 1 12 14C8 25 21 33 27 25C30 20 25 15 21 18" />
            <path d="M40 20C40 6 63 1 68 14C72 25 59 33 53 25C50 20 55 15 59 18" />
          </g>
          <path d="M0 26l6 7-6 7zM80 26l-6 7 6 7zM40 3l4 5-4 5-4-5z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

const arc = (x: number, bend: number) => `M${x} ${x === 100 ? 21 : 23}Q${x + bend} 100 ${x} ${x === 100 ? 179 : 177}`

/** Шаңырақ: киіз үйдің төбесі. Бетті айналдырғанда баяу бұрылады. */
export function Shanyrak({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const rotate = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 200])
  const bars = [[86, -9], [100, 0], [114, 9]].map(([x, b]) => arc(x, b))
  return (
    <motion.svg viewBox="0 0 200 200" style={{ rotate }} className={className} fill="none" stroke="currentColor" aria-hidden>
      <circle cx="100" cy="100" r="80" strokeWidth="7" />
      <circle cx="100" cy="100" r="71" strokeWidth="1.5" />
      <g strokeWidth="4">
        {bars.map((d) => <path key={d} d={d} />)}
        <g transform="rotate(90 100 100)">{bars.map((d) => <path key={d} d={d} />)}</g>
      </g>
      <g strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 48 }, (_, i) => <path key={i} d="M100 14V4" transform={`rotate(${i * 7.5} 100 100)`} />)}
      </g>
    </motion.svg>
  )
}
