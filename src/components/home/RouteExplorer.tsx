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
    <ul className="space-y-3">
      {routes.map((route) => {
        const isOpen = open === route.id
        return (
          <li key={route.id} className={`rounded-[2rem] px-5 transition-colors duration-500 md:px-10 ${isOpen ? 'bg-forest text-white' : 'bg-white hover:bg-lime'}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`route-${route.id}`}
                onClick={() => setOpen(isOpen ? null : route.id)}
                className="group flex w-full items-center gap-4 py-6 text-left md:gap-8"
              >
                <span className={`flex w-20 shrink-0 items-baseline font-display text-6xl leading-none font-bold tracking-[-0.05em] tabular-nums md:w-36 md:text-8xl ${isOpen ? 'text-lime' : 'text-forest'}`}>
                  {route.days}<span className="ml-1 font-sans text-base font-medium tracking-normal">күн</span>
                </span>
                <span className="flex-1 text-xl leading-tight font-bold md:text-4xl">{route.name}</span>
                <span className="hidden font-medium opacity-80 md:block">{route.start} қаласынан</span>
                <span className={`grid size-11 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? 'rotate-180 bg-lime text-ink' : 'bg-ink text-white'}`}>
                  <ChevronDown className="size-5" aria-hidden />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`route-${route.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <div className="pb-7 md:pb-10">
                    <p className="max-w-2xl text-lg leading-relaxed text-white/90">{route.summary}</p>
                    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-medium">
                      <span className="flex items-center gap-2"><MapPin className="size-4.5 text-lime" aria-hidden />{route.start}</span>
                      <span className="flex items-center gap-2"><CalendarDays className="size-4.5 text-lime" aria-hidden />{route.season}</span>
                    </p>
                    <ol className="mt-8 flex flex-col gap-3 md:h-80 md:flex-row">
                      {route.stops.map((stop) => (
                        <li key={stop.slug} className="flex-1 transition-[flex-grow] duration-500 ease-out-soft md:hover:grow-[1.6]">
                          <Link to={`/destinations/${stop.slug}`} className="relative isolate flex h-52 flex-col justify-end overflow-hidden rounded-3xl p-5 md:h-full">
                            <Photo id={stop.slug} sizes="(min-width: 768px) 45vw, 100vw" className="absolute inset-0 -z-20" />
                            <span className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 to-ink/5" />
                            <span className="absolute top-4 left-4 rounded-full bg-lime px-3.5 py-1 text-sm font-bold text-ink">{stop.day}</span>
                            <span className="text-2xl leading-tight font-bold">{findDestination(stop.slug)?.name}</span>
                            <span className="mt-1 leading-snug text-white/90">{stop.text}</span>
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
