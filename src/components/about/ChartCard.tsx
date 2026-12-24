import type { ReactNode } from 'react'
import type { Source } from '@/data/statistics'

interface Props {
  title: string
  note?: string
  sources?: Source[]
  children: ReactNode
  className?: string
}

export function ChartCard({ title, note, sources = [], children, className = '' }: Props) {
  return (
    <figure className={`flex min-w-0 flex-col rounded-[2rem] bg-white p-6 shadow-soft md:p-8 ${className}`}>
      <figcaption>
        <h3 className="text-xl leading-snug">{title}</h3>
        {note && <p className="mt-1.5 text-moss">{note}</p>}
      </figcaption>
      <div className="mt-6 flex-1">{children}</div>
      {sources.length > 0 && (
        <p className="mt-6 text-sm text-moss">
          Дереккөз: {sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-forest">{s.label}</a></span>)}
        </p>
      )}
    </figure>
  )
}
