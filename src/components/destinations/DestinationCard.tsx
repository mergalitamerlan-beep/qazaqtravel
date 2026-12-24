import { motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import type { Destination } from '@/data/destinations'

export function DestinationCard({ destination: d }: { destination: Destination }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <Photo id={d.slug} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[5/4]" imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-106" />
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-sm font-medium text-moss"><MapPin className="size-4" aria-hidden />{d.region}</p>
        <h3 className="mt-2 text-2xl">{d.name}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-moss">{d.summary}</p>
        <p className="mt-4 flex items-start gap-2 text-sm font-medium"><CalendarDays className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden />{d.seasonLabel}</p>
        {/* Сілтеме бүкіл карточканы жабады, бірақ экран оқу құралына біреу ғана */}
        <Link to={`/destinations/${d.slug}`} aria-label={`View Details: ${d.name}`} className="mt-5 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-cream px-5 font-semibold text-forest transition-colors duration-300 group-hover:bg-lime group-hover:text-ink after:absolute after:inset-0">
          View Details <ArrowUpRight className="size-4.5" aria-hidden />
        </Link>
      </div>
    </motion.article>
  )
}
