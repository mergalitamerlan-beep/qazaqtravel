import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import { destinations } from '@/data/destinations'

/** Сегіз фотопанель. Компьютерде тінтуір не фокус ашады, телефонда саусақпен сырғытылады. */
export function PlacePanels() {
  const [active, setActive] = useState(0)
  return (
    <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:h-[min(40rem,78svh)] md:gap-2 md:overflow-visible md:px-3 md:pb-0">
      {destinations.map((d, i) => {
        const open = i === active
        return (
          <li
            key={d.slug}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={`group relative isolate h-[30rem] w-[80vw] shrink-0 snap-center overflow-hidden rounded-[2rem] text-white transition-[flex-grow] duration-700 ease-out-soft md:h-full md:w-0 md:shrink md:basis-0 ${open ? 'md:grow-[7]' : 'md:grow'}`}
          >
            {/* Сурет ені тұрақты: панель ашылғанда ол созылмайды, тек көбірек көрінеді */}
            <Photo id={d.slug} sizes="(min-width: 768px) 60vw, 80vw" className="absolute inset-y-0 left-1/2 -z-20 w-full -translate-x-1/2 md:w-[56vw]" />
            <div className={`absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/15 to-transparent transition-opacity duration-500 ${open ? '' : 'md:opacity-80'}`} />

            <span aria-hidden className={`absolute bottom-7 left-1/2 hidden -translate-x-1/2 rotate-180 text-xl font-bold whitespace-nowrap transition-opacity duration-300 [writing-mode:vertical-rl] md:block ${open ? 'opacity-0' : 'delay-200'}`}>{d.name}</span>

            <div className={`absolute inset-x-0 bottom-0 p-6 transition-opacity duration-500 md:w-[34rem] md:p-9 ${open ? 'md:delay-200' : 'md:pointer-events-none md:opacity-0'}`}>
              <p className="font-medium text-lime">{d.region}</p>
              <h3 className="mt-1 text-4xl leading-none md:text-6xl">{d.name}</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/90">{d.summary}</p>
              <Link to={`/destinations/${d.slug}`} aria-label={`View Details: ${d.name}`} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink after:absolute after:inset-0">
                View Details <ArrowUpRight className="size-5" aria-hidden />
              </Link>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
