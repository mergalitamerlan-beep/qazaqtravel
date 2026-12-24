import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { OrnamentBand } from './Ornament'
import { Photo } from './Photo'

interface Props {
  title: string
  text: string
  photo: string
  children?: ReactNode
}

export function PageHeader({ title, text, photo, children }: Props) {
  return (
    <header className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-ink pt-32 pb-20 text-white md:min-h-[min(48rem,86svh)] md:pb-28">
      <motion.div className="absolute inset-0 -z-20" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}>
        <Photo id={photo} eager sizes="100vw" className="size-full" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/30 to-ink/45" />
      <div className="shell">
        <h1 className="max-w-6xl text-[clamp(2.7rem,8.2vw,7.5rem)] leading-[0.95] font-extrabold tracking-[-0.022em]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-2xl">{text}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
      <OrnamentBand className="absolute inset-x-0 bottom-0 text-lime" />
    </header>
  )
}
