import { CalendarDays, Check, Clock, Footprints, Route } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import { FactList } from '@/components/destinations/FactList'
import { Gallery } from '@/components/media/Gallery'
import { WeatherWidget } from '@/components/smart/WeatherWidget'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { useChat } from '@/context/ChatContext'
import { categoryLabels, destinations, findDestination, paceLabels, type Destination } from '@/data/destinations'
import { photosOf } from '@/data/photos'
import { usePageTitle } from '@/lib/usePageTitle'
import NotFoundPage from './NotFoundPage'

export default function DestinationPage() {
  const destination = findDestination(useParams().slug)
  return destination ? <Details destination={destination} /> : <NotFoundPage />
}

function Details({ destination: d }: { destination: Destination }) {
  usePageTitle(d.name)
  const navigate = useNavigate()
  const { send } = useChat()
  const gallery = photosOf(d.slug)
  const similar = destinations
    .filter((o) => o.slug !== d.slug)
    .sort((a, b) => overlap(b, d) - overlap(a, d))
    .slice(0, 3)

  const summary = [
    { icon: CalendarDays, label: 'Ең жақсы уақыты', value: d.seasonLabel },
    { icon: Clock, label: 'Ұзақтығы', value: d.days },
    { icon: Route, label: `${d.gateway} қаласынан`, value: d.distance },
    { icon: Footprints, label: 'Қарқыны', value: paceLabels[d.pace] },
  ]

  return (
    <>
      <PageHeader photo={d.slug} title={d.name} text={d.summary}>
        <p className="flex flex-wrap gap-2">
          {[d.region, ...d.categories.map((c) => categoryLabels[c])].map((t) => <span key={t} className="rounded-full bg-white/18 px-4 py-1.5 text-sm font-medium backdrop-blur-md">{t}</span>)}
        </p>
      </PageHeader>
      <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_23rem]">
        <div>
          <Link to="/destinations" className="font-semibold text-forest underline-offset-4 hover:underline">Барлық бағыттар</Link>
          <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed [&>p:first-child]:text-2xl [&>p:first-child]:leading-snug [&>p:first-child]:font-semibold md:[&>p:first-child]:text-3xl">
            {d.description.map((p) => <p key={p}>{p}</p>)}
          </div>
          <FactList facts={d.facts} className="mt-9 [&>div]:bg-white [&>div]:shadow-soft" />
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <section>
              <h2 className="text-2xl">Нені көру керек</h2>
              <ul className="mt-5 space-y-3.5">
                {d.highlights.map((h) => <li key={h} className="flex gap-3 leading-relaxed"><Check className="mt-1 size-5 shrink-0 text-forest" aria-hidden />{h}</li>)}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl">Саяхатшыға кеңес</h2>
              <ul className="mt-5 space-y-3.5">
                {d.tips.map((t) => <li key={t} className="border-l-2 border-lime pl-4 leading-relaxed">{t}</li>)}
              </ul>
            </section>
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-card bg-white p-6 shadow-soft">
            <dl className="space-y-5">
              {summary.map(({ icon: Icon, label, value }) => (
                <div key={label} className="grid grid-cols-[1.75rem_1fr] items-start gap-x-3">
                  <Icon className="row-span-2 mt-0.5 size-5.5 text-forest" aria-hidden />
                  <dt className="text-sm text-moss">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <Button className="mt-7 w-full" onClick={() => { send(`${d.name} туралы айтып бер`); navigate('/guide') }}>AI гидтен сұрау</Button>
          </div>
          <WeatherWidget fixed={d} />
        </aside>
      </div>
      {gallery.length > 1 && (
        <section className="shell pb-20">
          <h2 className="mb-8 text-4xl md:text-6xl">Суреттер</h2>
          <Gallery items={gallery} />
        </section>
      )}
      <section className="bg-lime py-20 md:py-28"><div className="shell">
        <h2 className="mb-10 text-4xl md:text-6xl">Ұқсас бағыттар</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((s) => <div key={s.slug} className="h-[27rem]"><DestinationCard destination={s} /></div>)}
        </div>
      </div></section>
    </>
  )
}

const overlap = (a: Destination, b: Destination) =>
  a.categories.filter((c) => b.categories.includes(c)).length + (a.gateway === b.gateway ? 0.5 : 0)
