import { AnimatePresence, motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import { Gallery } from '@/components/media/Gallery'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { categoryLabels, destinations, type Category } from '@/data/destinations'
import { photos } from '@/data/photos'
import { usePageTitle } from '@/lib/usePageTitle'

const filters: { id: Category; en: string }[] = [
  { id: 'mountains', en: 'Mountains' },
  { id: 'lakes', en: 'Lakes' },
  { id: 'nature', en: 'Nature' },
  { id: 'history', en: 'Historical Places' },
]

/** Екі мен үш карточкалық қатарлар алмасады, соңғы қатар әрдайым толық. */
const spans: Record<number, string[]> = {
  8: ['lg:col-span-7', 'lg:col-span-5', ...Array(6).fill('lg:col-span-4')],
  6: ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-7', 'lg:col-span-5'],
  2: ['lg:col-span-7', 'lg:col-span-5'],
}
const span = (i: number, total: number) => spans[total]?.[i] ?? 'lg:col-span-4'

export default function DestinationsPage() {
  usePageTitle('Бағыттар')
  const [params, setParams] = useSearchParams()
  const active = filters.find((f) => f.id === params.get('category'))?.id
  const list = active ? destinations.filter((d) => d.categories.includes(active)) : destinations

  const chip = (selected: boolean) =>
    `h-11 rounded-full px-5 font-semibold transition-colors duration-300 ${selected ? 'bg-forest text-white' : 'bg-white text-ink shadow-soft hover:bg-lime'}`

  return (
    <>
      <PageHeader photo="shymbulak" title="Қазақстан бағыттары" text="Тау, көл, шөл және тарихи қалалар. Қызығушылығыңызға қарай сүзіп, толық мәліметін ашыңыз." />
      <section className="shell py-14 md:py-20">
        <div className="mb-10 flex flex-wrap items-center gap-2.5" role="group" aria-label="Санат бойынша сүзу">
          <button type="button" aria-pressed={!active} onClick={() => setParams({}, { replace: true, preventScrollReset: true })} className={chip(!active)}>Барлығы</button>
          {filters.map((f) => (
            <button key={f.id} type="button" title={categoryLabels[f.id]} aria-pressed={active === f.id} onClick={() => setParams({ category: f.id }, { replace: true, preventScrollReset: true })} className={chip(active === f.id)}>{f.en}</button>
          ))}
          <p className="ml-auto text-moss" role="status">{list.length} бағыт табылды</p>
        </div>
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {list.map((d, i) => (
              <motion.div key={d.slug} layout="position" className={`h-[27rem] lg:h-[32rem] ${span(i, list.length)}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                <DestinationCard destination={d} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
      <section className="bg-ink py-20 text-white md:py-28"><div className="shell">
        <SectionHeading light title="Фотогалерея" text="Суретті басып үлкейтіңіз. Авторы мен лицензиясы әр суреттің астында жазылған." />
        <Gallery items={photos} />
      </div></section>
    </>
  )
}
