import { useEffect } from 'react'
import { Landmark, Mountain, Tent, Users } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import { ElevationProfile } from '@/components/home/ElevationProfile'
import { Hero } from '@/components/home/Hero'
import { RouteExplorer } from '@/components/home/RouteExplorer'
import { Button } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { destinations, findDestination } from '@/data/destinations'
import { routes } from '@/data/routes'
import { usePageTitle } from '@/lib/usePageTitle'

const popular = ['kolsai', 'bozzhyra', 'turkistan'].map((slug) => findDestination(slug)!)

const figures = [
  { value: destinations.length, label: 'таңдаулы бағыт' },
  { value: new Set(destinations.map((d) => d.region)).size, label: 'өңір мен қала' },
  { value: routes.length, label: 'дайын маршрут' },
  { value: destinations.filter((d) => d.seasons.includes('winter')).length, label: 'қысқы бағыт' },
]

const reasons = [
  { icon: Mountain, title: 'Бір елде бәрі бар', text: 'Мұздық, құм төбе, каньон мен қарағай орманы: ландшафт бір күндік жолда өзгеріп үлгереді.' },
  { icon: Tent, title: 'Кең әрі тыныш', text: 'Халық сирек қоныстанған, сондықтан танымал орындарда да табиғатпен оңаша қаласыз.' },
  { icon: Landmark, title: 'Тірі тарих', text: 'Сақ қорғандары, Жібек жолы қалалары мен ортағасырлық кесенелер саяхат жолының бойында.' },
  { icon: Users, title: 'Қонақжай халық', text: 'Ауылдағы үйде түнеп, дастарқан басында танысу — сапардың ең есте қаларлық сәті.' },
]

export function HomePage() {
  usePageTitle('Қазақстан туризмі')
  const { hash, key } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return (
    <>
      <Hero />

      <section id="discover" className="shell py-20 md:py-28">
        <SectionHeading title="Танымал бағыттар" text="Алғашқы сапарға ең жиі таңдалатын үш орын: тау көлі, ақ шатқал және ежелгі қала." action={<Button to="/destinations" variant="outline">Барлық бағыттар</Button>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((d, i) => <Reveal key={d.slug} delay={i * 0.1}><DestinationCard destination={d} /></Reveal>)}
        </div>
        <Reveal className="mt-14">
          <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
            {figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end border-l-2 border-lime pl-5">
                <dt className="text-moss">{f.label}</dt>
                <dd className="font-display text-5xl font-bold tracking-tight text-forest">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="bg-ink py-20 md:py-28">
        <div className="shell">
          <SectionHeading light title="Каспийден Тянь-Шаньға дейін" text="Сегіз бағыттың теңіз деңгейінен биіктігі, батыстан шығысқа қарай. Нүктені таңдаңыз." />
          <ElevationProfile />
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHeading title="Дайын маршруттар" text="Күн санына қарай таңдаңыз. Әр аялдаманың толық сипаттамасы бар." />
        <RouteExplorer />
      </section>

      <section className="shell grid gap-10 pb-20 md:pb-28 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal><Photo id="reasons" sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] rounded-[2.5rem] lg:aspect-[4/5]" /></Reveal>
        <div>
          <h2 className="text-3xl leading-[1.12] md:text-[2.75rem]">Неге Қазақстан?</h2>
          <ul className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.07}>
                  <Icon className="size-8 text-forest" strokeWidth={1.6} aria-hidden />
                  <h3 className="mt-3 text-xl">{title}</h3>
                  <p className="mt-2 leading-relaxed text-moss">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell pb-20 md:pb-28">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-forest px-7 py-14 text-white md:px-16 md:py-20">
            <Photo id="cta" sizes="100vw" className="absolute inset-0 -z-20 size-full" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/60 to-ink/10" />
            <h2 className="max-w-xl text-3xl leading-tight md:text-5xl">Қайда барарыңызды білмейсіз бе?</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/85">Маусымды, күн санын және қызығушылығыңызды айтыңыз, Smart Travel сізге сай бағытты есептеп береді.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/smart-travel" variant="lime">Бағыт таңдау</Button>
              <Button to="/guide" variant="ghost">AI гидтен сұрау</Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
