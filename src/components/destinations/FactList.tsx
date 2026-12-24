interface Props {
  facts: { label: string; value: string }[]
  className?: string
}

export function FactList({ facts, className = '' }: Props) {
  return (
    <dl className={`grid gap-3 sm:grid-cols-3 ${className}`}>
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col-reverse justify-end rounded-2xl bg-cream px-4 py-4">
          <dt className="mt-0.5 text-sm text-moss">{f.label}</dt>
          <dd className="text-lg font-bold text-forest">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}
