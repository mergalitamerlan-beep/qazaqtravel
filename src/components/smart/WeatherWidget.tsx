import { useEffect, useState } from 'react'
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, Droplets, RefreshCw, Sun, Wind, type LucideIcon } from 'lucide-react'
import { destinations, type Destination } from '@/data/destinations'
import { demoWeather, describeSky, fetchWeather, weatherAdvice, type Sky, type Weather } from '@/lib/weather'

const icons: Record<Sky, LucideIcon> = { clear: Sun, cloudy: Cloud, fog: CloudFog, rain: CloudRain, snow: CloudSnow, storm: CloudLightning }
const weekdays = ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб']
const signed = (t: number) => `${t > 0 ? '+' : t < 0 ? '−' : ''}${Math.abs(t)}°`

/** fixed берілсе, бір ғана бағыттың ауа райын көрсетеді. */
export function WeatherWidget({ fixed }: { fixed?: Destination }) {
  const [slug, setSlug] = useState(fixed?.slug ?? 'medeu')
  const [attempt, setAttempt] = useState(0)
  const [weather, setWeather] = useState<Weather | null>(null)
  const place = fixed ?? destinations.find((d) => d.slug === slug)!

  useEffect(() => {
    const abort = new AbortController()
    let unmounted = false
    setWeather(null)
    const timer = setTimeout(() => abort.abort(), 8000)
    fetchWeather(place, abort.signal)
      .catch(() => demoWeather(place))
      .then((w) => { if (!unmounted) setWeather(w) })
      .finally(() => clearTimeout(timer))
    return () => { unmounted = true; clearTimeout(timer); abort.abort() }
  }, [place, attempt])

  const sky = weather && describeSky(weather.code)
  const Icon = sky ? icons[sky.sky] : Cloud
  return (
    <section aria-label={`Ауа райы: ${place.name}`} className={`flex flex-col rounded-card bg-forest p-6 text-white shadow-soft md:p-7 ${fixed ? '' : 'h-full'}`}>
      <div className="flex items-center justify-between gap-3">
        {fixed ? <h2 className="text-xl">Ауа райы</h2> : (
          <select value={slug} onChange={(e) => setSlug(e.target.value)} aria-label="Бағытты таңдау" className="h-11 max-w-[70%] rounded-full bg-white/14 px-4 font-semibold [&>option]:text-ink">
            {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
          </select>
        )}
        <button type="button" onClick={() => setAttempt((a) => a + 1)} disabled={!weather} aria-label="Ауа райын жаңарту" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/14 hover:bg-white/25">
          <RefreshCw className={`size-4.5 ${weather ? '' : 'animate-spin'}`} />
        </button>
      </div>
      {!weather || !sky ? (
        <div role="status" className="grid min-h-80 flex-1 place-items-center text-white/75">Ауа райы жүктелуде…</div>
      ) : (
        <>
          <div className="mt-6 flex items-center justify-between gap-4">
            <div>
              <p className="font-display text-7xl leading-none font-bold tracking-tighter tabular-nums">{signed(weather.temperature)}</p>
              <p className="mt-3 text-lg font-medium">{sky.label}</p>
            </div>
            <Icon className="size-20 text-lime" strokeWidth={1.25} aria-hidden />
          </div>
          <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-white/90">
            <div className="flex items-center gap-2"><Wind className="size-4.5" aria-hidden /><dt>Жел</dt><dd className="font-semibold">{weather.wind} м/с</dd></div>
            <div className="flex items-center gap-2"><Droplets className="size-4.5" aria-hidden /><dt>Ылғал</dt><dd className="font-semibold">{weather.humidity}%</dd></div>
          </dl>
          <ol className="mt-6 grid grid-cols-5 gap-1 border-y border-white/18 py-4 text-center text-sm">
            {weather.days.map((day, i) => {
              const s = describeSky(day.code)
              const DayIcon = icons[s.sky]
              return (
                <li key={day.date}>
                  <span className="text-white/75">{i === 0 ? 'Бүгін' : weekdays[new Date(`${day.date}T12:00`).getDay()]}</span>
                  <DayIcon className="mx-auto my-2 size-5 text-lime" role="img" aria-label={s.label} />
                  <span className="block font-semibold tabular-nums">{signed(day.max)}</span>
                  <span className="block text-white/70 tabular-nums">{signed(day.min)}</span>
                </li>
              )
            })}
          </ol>
          <ul className="mt-5 flex-1 space-y-2 leading-relaxed">
            {weatherAdvice(weather).map((a) => <li key={a} className="border-l-2 border-lime pl-3">{a}</li>)}
          </ul>
          <p className="mt-6 text-sm text-white/75">
            {weather.isDemo
              ? <span className="inline-block rounded-2xl bg-lime px-3 py-1.5 font-semibold text-ink">Демо деректер: ауа райы қызметімен байланыс жоқ</span>
              : <>Нақты деректер: <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline">Open-Meteo</a></>}
          </p>
        </>
      )}
    </section>
  )
}
