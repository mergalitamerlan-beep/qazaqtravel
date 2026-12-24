import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type Variant = 'lime' | 'forest' | 'ghost' | 'outline'

const styles: Record<Variant, string> = {
  lime: 'bg-lime text-ink hover:bg-[#d6ef84]',
  forest: 'bg-forest text-white hover:bg-ink',
  ghost: 'bg-white/12 text-white ring-1 ring-inset ring-white/45 backdrop-blur-md hover:bg-white/22',
  outline: 'text-forest ring-1 ring-inset ring-forest/35 hover:bg-forest hover:text-white',
}

const base =
  'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-45'

interface Props {
  children: ReactNode
  variant?: Variant
  /** Ішкі сілтеме. Берілмесе, батырма ретінде жұмыс істейді. */
  to?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}

const MotionLink = motion.create(Link)

export function Button({ children, variant = 'forest', to, onClick, type = 'button', disabled, className = '' }: Props) {
  const shared = {
    className: `${base} ${styles[variant]} ${className}`,
    whileTap: { scale: 0.96 },
    onClick,
  }
  return to ? (
    <MotionLink to={to} {...shared}>{children}</MotionLink>
  ) : (
    <motion.button type={type} disabled={disabled} {...shared}>{children}</motion.button>
  )
}
