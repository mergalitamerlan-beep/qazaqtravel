import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { destinations, formatMeters } from '@/data/destinations'

const WIDTH = 1200
const HEIGHT = 300
const MAX = 2500
const places = [...destinations].sort((a, b) => a.coords[1] - b.coords[1]) // батыстан шығысқа
const points = places.map((d, i) => ({
  x: ((i + 0.5) / places.length) * WIDTH,
  y: HEIGHT - 30 - (d.elevation / MAX) * (HEIGHT - 70),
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

/** Сегіз бағыт бір қимада. Нүкте таңдалғанда сол жердің суреті нүктеден бүкіл экранға жайылады. */
export function ElevationProfile() {
  const [active, setActive] = useState(places.findIndex((p) => p.slug === 'shymbulak'))
  const place = places[active]
  const origin = `${((active + 0.5) / places.length) * 100}% 78%`

  return (
    <section className="relative isolate flex min-h-[46rem] flex-col justify-between overflow-hidden bg-ink pt-20 text-white md:min-h-[min(60rem,100svh)] md:pt-28">
      <AnimatePresence initial={false}>
        <motion.div
          key={place.slug}
          className="absolute inset-0 -z-20"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ opacity: 0.99 }}
          transition={{ duration: 1.1, ease: [0.3, 0, 0.2, 1] }}
        >
          <Photo id={place.slug} sizes="100vw" className="size-full" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink/80 via-ink/30 to-ink/95" />

      <div className="shell flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-4xl leading-[1.05] md:text-6xl">Каспийден Тянь-Шаньға дейін</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">Сегіз бағыттың теңіз деңгейінен биіктігі, батыстан шығысқа қарай. Нүктені таңдаңыз.</p>
        </div>
        <div className="min-h-[15rem] lg:w-[27rem]" aria-live="polite">
          <motion.div key={place.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
            <p className="font-display text-7xl leading-none font-bold tracking-[-0.05em] text-lime tabular-nums md:text-8xl">{formatMeters(place.elevation)}</p>
            <h3 className="mt-3 text-3xl">{place.name}</h3>
            <p className="mt-2 leading-relaxed text-white/90">{place.summary}</p>
            <Button to={`/destinations/${place.slug}`} variant="ghost" className="mt-5">View Details</Button>
          </motion.div>
        </div>
      </div>

      <div>
        <div className="relative mt-14 h-[13rem] md:mt-24 md:h-[19rem]">
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
            <defs>
              <linearGradient id="relief" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C9E66B" stopOpacity="0.5" />
                <stop offset="1" stopColor="#C9E66B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path d={`${line} V${HEIGHT} H0 Z`} fill="url(#relief)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.7 }} />
            <motion.path d={line} fill="none" stroke="#C9E66B" strokeWidth={3} vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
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
                className="group absolute grid h-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl"
                style={{ left: `${(points[i].x / WIDTH) * 100}%`, top: `${(points[i].y / HEIGHT) * 100}%`, width: `${100 / places.length}%` }}
              >
                <span className={`rounded-full ring-8 transition-all duration-300 ${selected ? 'size-6 bg-white ring-lime/50' : 'size-4 bg-lime ring-transparent group-hover:ring-lime/35'}`} />
                <span className={`absolute bottom-[90%] hidden text-center leading-tight whitespace-nowrap transition-colors md:block ${selected ? 'text-lime' : 'text-white'}`}>
                  <span className="block font-semibold">{d.name}</span>
                  <span className="font-display tabular-nums">{formatMeters(d.elevation)}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div className="flex justify-between bg-ink/60 px-5 py-4 font-medium text-white/85 md:px-10">
          <span>Батыс, Каспий</span>
          <span>Шығыс, Тянь-Шань</span>
        </div>
      </div>
    </section>
  )
}
