import type { ReactNode } from 'react'
import { Photo } from './Photo'

interface Props {
  title: string
  text: string
  photo: string
  children?: ReactNode
}

export function PageHeader({ title, text, photo, children }: Props) {
  return (
    <header className="relative isolate flex min-h-[26rem] items-end overflow-hidden bg-ink pt-32 pb-12 text-white md:min-h-[30rem] md:pb-16">
      <Photo id={photo} eager sizes="100vw" className="absolute inset-0 -z-20 size-full" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/40" />
      <div className="shell">
        <h1 className="max-w-3xl text-4xl leading-[1.08] md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{text}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  )
}
