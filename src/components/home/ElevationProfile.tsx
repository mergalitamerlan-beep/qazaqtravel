import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { destinations, formatMeters } from '@/data/destinations'

const WIDTH = 1200
const HEIGHT = 380
const MAX = 2500
const places = [...destinations].sort((a, b) => a.coords[1] - b.coords[1]) // батыстан шығысқа
const points = places.map((d, i) => ({
  x: ((i + 0.5) / places.length) * WIDTH,
  y: HEIGHT - 60 - (d.elevation / MAX) * (HEIGHT - 110),
}))

/** Нүктелер арқылы өтетін жұмсақ қисық (көлденең жанамалы Безье). */
const line = (() => {
  const all = [{ x: 0, y: points[0].y + 12 }, ...points, { x: WIDTH, y: points.at(-1)!.y + 30 }]
  return all.reduce((path, p, i) => {
    if (i === 0) return `M${p.x} ${p.y}`
    const mid = (all[i - 1].x + p.x) / 2
    return `${path} C${mid} ${all[i - 1].y} ${mid} ${p.y} ${p.x} ${p.y}`
  }, '')
})()

/** Сегіз бағыт бір қимада: батыстан шығысқа қарай биіктік профилі. */
export function ElevationProfile() {
  const [active, setActive] = useState(places.findIndex((p) => p.slug === 'shymbulak'))
  const place = places[active]

  return (
    <div>
      <div className="relative" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}`, minHeight: '13rem', width: '100%' }}>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="relief" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C9E66B" stopOpacity="0.42" />
              <stop offset="1" stopColor="#C9E66B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path d={`${line} V${HEIGHT} H0 Z`} fill="url(#relief)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.7 }} />
          <motion.path d={line} fill="none" stroke="#C9E66B" strokeWidth={2.5} vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
        </svg>
        {places.map((d, i) => {
          const selected = i === active
          return (
            <button
              key={d.slug}
              type="button"
              aria-pressed={selected}
              aria-label={`${d.name}, ${formatMeters(d.elevation)}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className="group absolute grid h-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl"
              style={{ left: `${(points[i].x / WIDTH) * 100}%`, top: `${(points[i].y / HEIGHT) * 100}%`, width: `${100 / places.length}%` }}
            >
              <span className={`rounded-full ring-6 transition-all duration-300 ${selected ? 'size-5 bg-white ring-lime/45' : 'size-3 bg-lime ring-transparent group-hover:ring-lime/30'}`} />
              <span className={`absolute bottom-full hidden text-center leading-tight whitespace-nowrap transition-colors md:block ${selected ? 'text-white' : 'text-white/65'}`}>
                <span className="block text-sm font-semibold">{d.name}</span>
                <span className="font-display text-sm tabular-nums">{formatMeters(d.elevation)}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-2 flex justify-between border-t border-white/20 pt-3 text-sm text-white/65">
        <span>Батыс, Каспий</span>
        <span>Шығыс, Тянь-Шань</span>
      </div>

      <div className="mt-10 min-h-[17rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={place.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="grid gap-7 md:grid-cols-[1.1fr_1fr] md:items-center"
          >
            <Photo id={place.slug} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/9] rounded-card" />
            <div className="text-white">
              <p className="font-display text-5xl font-bold tracking-tight text-lime tabular-nums md:text-6xl">{formatMeters(place.elevation)}</p>
              <h3 className="mt-3 text-2xl">{place.name}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-white/80">{place.summary}</p>
              <Button to={`/destinations/${place.slug}`} variant="lime" className="mt-6">View Details</Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
