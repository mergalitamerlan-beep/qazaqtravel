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
      <div className="max-w-2xl">
        <h2 className={`text-3xl leading-[1.12] md:text-[2.75rem] ${light ? 'text-white' : ''}`}>{title}</h2>
        {text && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/75' : 'text-moss'}`}>{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
