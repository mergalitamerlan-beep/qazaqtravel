import { DestinationTable } from '@/components/smart/DestinationTable'
import { KazakhstanMap } from '@/components/smart/KazakhstanMap'
import { LivingSteppe } from '@/components/smart/LivingSteppe'
import { TravelAgent } from '@/components/smart/TravelAgent'
import { WeatherWidget } from '@/components/smart/WeatherWidget'
import { PageHeader } from '@/components/ui/PageHeader'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { usePageTitle } from '@/lib/usePageTitle'

const sections = [
  ['agent', 'AI Travel Agent'],
  ['map', 'Карта мен ауа райы'],
  ['table', 'Кесте'],
  ['steppe', 'Тірі дала'],
]

export default function SmartTravelPage() {
  usePageTitle('Smart Travel')
  return (
    <>
      <PageHeader photo="charyn" title="Smart Travel" text="Бағытты таңдаудан ауа райын тексеруге дейін: сапарды жоспарлауға керек құралдардың бәрі бір бетте.">
        <nav aria-label="Бет бөлімдері" className="flex flex-wrap gap-2.5">
          {sections.map(([id, label]) => <a key={id} href={`#${id}`} className="flex h-11 items-center rounded-full bg-white/15 px-5 font-semibold backdrop-blur-md transition-colors hover:bg-lime hover:text-ink">{label}</a>)}
        </nav>
      </PageHeader>

      <section id="agent" className="shell py-16 md:py-24">
        <SectionHeading title="AI Travel Agent" text="Қалауыңызды өзгерткен сайын ұсыныс бірден қайта есептеледі." />
        <TravelAgent />
      </section>

      <section id="map" className="shell pb-16 md:pb-24">
        <SectionHeading title="Карта мен ауа райы" text="Маркерді басып, орынның сипаттамасын оқыңыз. Барар жердің бүгінгі ауа райын қатар тексеріңіз." />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <div className="min-w-0"><KazakhstanMap /></div>
          <WeatherWidget />
        </div>
      </section>

      <section id="table" className="shell pb-16 md:pb-24">
        <SectionHeading title="Бағыттар кестесі" text="Іздеңіз, сүзіңіз, баған тақырыбын басып сұрыптаңыз." />
        <DestinationTable />
      </section>

      <section id="steppe" className="shell pb-20 md:pb-28">
        <SectionHeading title="Тірі дала" text="Сырғытпаны жылжытып, қазақ даласының бір тәулігін көріңіз." />
        <Reveal><LivingSteppe /></Reveal>
      </section>
    </>
  )
}
