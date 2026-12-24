import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, ChevronDown, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import { findDestination } from '@/data/destinations'
import { routes } from '@/data/routes'

export function RouteExplorer() {
  const [open, setOpen] = useState<string | null>(routes[0].id)
  return (
    <ul className="divide-y divide-ink/12 border-y border-ink/12">
      {routes.map((route) => {
        const isOpen = open === route.id
        return (
          <li key={route.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`route-${route.id}`}
                onClick={() => setOpen(isOpen ? null : route.id)}
                className="group flex w-full items-center gap-4 py-6 text-left md:gap-8"
              >
                <span className="w-16 shrink-0 font-display text-4xl font-bold text-forest tabular-nums md:w-24 md:text-5xl">
                  {route.days}<span className="ml-1 font-sans text-base font-medium text-moss">күн</span>
                </span>
                <span className="flex-1 text-xl transition-transform duration-300 group-hover:translate-x-1 md:text-2xl">{route.name}</span>
                <span className="hidden text-base font-medium text-moss md:block">{route.start} қаласынан</span>
                <span className={`grid size-11 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? 'rotate-180 bg-lime' : 'bg-white group-hover:bg-lime'}`}>
                  <ChevronDown className="size-5" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`route-${route.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <div className="pb-9 md:pl-32">
                    <p className="max-w-2xl text-lg leading-relaxed text-moss">{route.summary}</p>
                    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium">
                      <span className="flex items-center gap-2"><MapPin className="size-4.5 text-forest" aria-hidden />{route.start}</span>
                      <span className="flex items-center gap-2"><CalendarDays className="size-4.5 text-forest" aria-hidden />{route.season}</span>
                    </p>
                    <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {route.stops.map((stop) => (
                        <li key={stop.slug}>
                          <Link to={`/destinations/${stop.slug}`} className="group flex items-center gap-4 rounded-3xl bg-white p-2.5 pr-5 shadow-soft transition-shadow hover:shadow-lift">
                            <Photo id={stop.slug} sizes="96px" className="size-20 shrink-0 rounded-2xl" />
                            <span>
                              <span className="text-sm font-medium text-moss">{stop.day}</span>
                              <span className="block leading-snug font-semibold group-hover:text-forest">{findDestination(stop.slug)?.name}</span>
                              <span className="block text-sm leading-snug text-moss">{stop.text}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
