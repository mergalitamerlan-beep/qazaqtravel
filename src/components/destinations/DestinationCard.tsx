import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import type { Destination } from '@/data/destinations'

/** Сурет карточканы толық жабады. Биіктігін сыртқы контейнер береді. */
export function DestinationCard({ destination: d }: { destination: Destination }) {
  return (
    <article className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-white md:p-8">
      <Photo id={d.slug} sizes="(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 -z-20" imgClassName="transition-transform duration-1000 ease-out-soft group-hover:scale-108" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/35 via-55% to-ink/5" />
      <p className="font-medium text-lime">{d.region}</p>
      <h3 className="mt-1 text-4xl leading-none md:text-5xl">{d.name}</h3>
      <p className="mt-3 max-w-md leading-relaxed text-white/90">{d.summary}</p>
      <p className="mt-1 text-white/80">{d.seasonLabel}</p>
      {/* Сілтеме бүкіл карточканы жабады, бірақ экран оқу құралына біреу ғана */}
      <Link to={`/destinations/${d.slug}`} aria-label={`View Details: ${d.name}`} className="mt-5 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-white/22 px-5 font-semibold transition-colors duration-300 group-hover:bg-lime group-hover:text-ink after:absolute after:inset-0">
        View Details <ArrowUpRight className="size-4.5" aria-hidden />
      </Link>
    </article>
  )
}
