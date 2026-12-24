import { Bot, CloudSun, Map, SlidersHorizontal } from 'lucide-react'
import { ChartCard } from '@/components/about/ChartCard'
import { GuestMixChart } from '@/components/about/GuestMixChart'
import { GuestsChart } from '@/components/about/GuestsChart'
import { SeasonCalendar } from '@/components/about/SeasonCalendar'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { keyFigures, sources } from '@/data/statistics'
import { usePageTitle } from '@/lib/usePageTitle'

const technologies = [
  { icon: Bot, title: 'Жасанды интеллект', problem: 'Мәлімет ондаған сайтқа шашыраған', solution: 'AI көмекші сұраққа бірден жауап беріп, күндерге бөлінген маршрут құрады.' },
  { icon: SlidersHorizontal, title: 'Жеке ұсыныс', problem: 'Барлығына бірдей кеңес беріледі', solution: 'Жүйе қызығушылықты, маусымды және күн санын ескеріп, бағыттарды ұпаймен саралайды.' },
  { icon: Map, title: 'Интерактивті карта', problem: 'Ара қашықтықты елестету қиын', solution: 'Бағыттардың орналасуын көріп, көршілес орындарды бір сапарға біріктіруге болады.' },
  { icon: CloudSun, title: 'Ашық деректер', problem: 'Тауда ауа райы сағат сайын өзгереді', solution: 'Open-Meteo қызметінен алынған болжам шығар алдында дұрыс шешім қабылдауға көмектеседі.' },
]

export default function AboutPage() {
  usePageTitle('Жоба туралы')
  return (
    <>
      <PageHeader photo="burabay" title="Туған елді тануды жеңілдетеміз" text="QazaqTravel — Қазақстанның көрікті жерлерін таныстыратын және сапарды AI көмегімен жоспарлайтын виртуалды гид." />

      <section className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="text-3xl leading-tight md:text-[2.75rem]">Жобаның мақсаты</h2>
          <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed">
            <p>Саяхатшы бір бетте отырып бағыт таңдап, ауа райын тексеріп, маршрут құра алуы керек. QazaqTravel осы үш қадамды біріктіреді.</p>
            <p>Жоба екі топқа арналған: елін жаңа қырынан танығысы келетін тұрғындарға және Қазақстанға алғаш келетін қонақтарға.</p>
          </div>
        </div>
        <Reveal><Photo id="turkistan" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] rounded-[2.5rem]" /></Reveal>
      </section>

      <section className="bg-ink py-16 text-white md:py-24">
        <div className="shell">
          <SectionHeading light title="Туризм неге маңызды?" text="2025 жылғы көрсеткіштер саланың экономикадағы салмағын көрсетеді." />
          <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {keyFigures.map((f) => (
              <div key={f.value} className="flex flex-col">
                <dt className="order-2 mt-2 leading-relaxed text-white/80">{f.label}</dt>
                <dd className="order-1 font-display text-5xl font-bold tracking-tight whitespace-nowrap text-lime">{f.value}</dd>
                <dd className="order-3 mt-2 text-sm text-white/65"><a href={f.source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-lime">{f.source.label}</a></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell py-16 md:py-24">
        <SectionHeading title="Сандар не дейді" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="min-w-0"><ChartCard className="h-full" title="Қонақүйлердегі шетелдік қонақ екі жылда 43%-ға көбейді" note="Орналастыру орындарында қызмет көрсетілген шетелдіктер, млн адам" sources={[sources.guests]}><GuestsChart /></ChartCard></Reveal>
          <Reveal className="min-w-0" delay={0.08}><ChartCard className="h-full" title="Әр жеті қонақтың алтауы — ел тұрғыны" note="Орналастыру орындарының қонақтары, 2025 жыл" sources={[sources.domestic, sources.guests]}><GuestMixChart /></ChartCard></Reveal>
          <Reveal className="min-w-0 lg:col-span-2"><ChartCard title="Жыл бойы баратын жер бар" note="Жасыл ұяшық — баруға қолайлы ай. QazaqTravel каталогы бойынша."><SeasonCalendar /></ChartCard></Reveal>
        </div>
        <div className="mt-14 grid gap-8 text-lg leading-relaxed md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="mb-3 text-2xl">Ішкі сұраныс — саланың тірегі</h3>
            <p>Қонақтардың басым бөлігі — қазақстандықтар. Демек, сапалы мәлімет ең алдымен қазақ тілінде қажет. QazaqTravel-дің негізгі тілі сондықтан қазақша: бағыттар, маршруттар мен кеңестер бірінші кезекте ел тұрғынына түсінікті болуы тиіс.</p>
          </div>
          <div>
            <h3 className="mb-3 text-2xl">Маусым — басты шектеу</h3>
            <p>Күнтізбеден көрінетіндей, наурыз бен қарашада қолайлы бағыт аз, ал маусым мен қыркүйекте көп. Ағынды жылға тең бөлу үшін саяхатшыға қыста Шымбұлақты, көктемде Түркістан мен Маңғыстауды ұсынған тиімді.</p>
          </div>
        </div>
      </section>

      <section className="shell pb-16 md:pb-24">
        <SectionHeading title="Цифрлық технология нені өзгертеді" text="Саяхатшының төрт мәселесі және олардың осы сайттағы шешімі." />
        <ul className="grid gap-5 md:grid-cols-2">
          {technologies.map(({ icon: Icon, title, problem, solution }, i) => (
            <li key={title}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <div className="flex h-full gap-5 rounded-card bg-white p-6 shadow-soft md:p-7">
                  <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-lime"><Icon className="size-6" aria-hidden /></span>
                  <div>
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-2 text-moss">{problem}.</p>
                    <p className="mt-2 leading-relaxed">{solution}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/smart-travel">Smart Travel құралдарын ашу</Button>
          <Button to="/guide" variant="outline">AI гидпен сөйлесу</Button>
        </div>
      </section>
    </>
  )
}
