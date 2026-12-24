import type { ReactNode } from 'react'

interface Props {
  title: string
  text?: string
  light?: boolean
  action?: ReactNode
}

export function SectionHeading({ title, text, light, action }: Props) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <h2 className={`text-4xl leading-[1.04] md:text-6xl ${light ? 'text-white' : ''}`}>{title}</h2>
        {text && <p className={`mt-4 max-w-2xl text-lg md:text-xl leading-relaxed ${light ? 'text-white/80' : 'text-ink/80'}`}>{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
