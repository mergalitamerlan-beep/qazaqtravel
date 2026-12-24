import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { OrnamentBand } from '@/components/ui/Ornament'
import { Photo } from '@/components/ui/Photo'
import { getPhoto } from '@/data/photos'

const reasons = [
  { photo: 'altyn-emel', title: 'Бір елде бәрі бар', text: 'Мұздық, құм төбе, каньон мен қарағай орманы: ландшафт бір күндік жолда өзгеріп үлгереді.' },
  { photo: 'reasons', title: 'Кең әрі тыныш', text: 'Халық сирек қоныстанған, сондықтан танымал орындарда да табиғатпен оңаша қаласыз.' },
  { photo: 'turkistan-3', title: 'Тірі тарих', text: 'Сақ қорғандары, Жібек жолы қалалары мен ортағасырлық кесенелер саяхат жолының бойында.' },
  { photo: 'ai-2', title: 'Қонақжай халық', text: 'Ауылдағы үйде түнеп, дастарқан басында танысу — сапардың ең есте қаларлық сәті.' },
]

export function Reasons() {
  const [active, setActive] = useState(0)
  const { photo } = reasons[active]
  return (
    <section className="overflow-hidden bg-lime">
      <OrnamentBand className="text-forest/25" />
      <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="text-2xl font-semibold text-forest">Неге Қазақстан?</h2>
          <ul className="mt-5">
            {reasons.map((r, i) => {
              const open = i === active
              return (
                <li key={r.title}>
                  <button type="button" aria-expanded={open} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className={`block w-full py-2 text-left text-[clamp(2.1rem,5.2vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.022em] transition-colors duration-300 ${open ? 'text-ink' : 'text-forest/45 hover:text-forest'}`}>
                    {r.title}
                  </button>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="max-w-lg overflow-hidden text-lg leading-relaxed" aria-hidden={!open}><span className="block pt-1 pb-5">{r.text}</span></p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="relative aspect-[4/3] lg:aspect-[4/5]">
          <AnimatePresence initial={false}>
            <motion.div
              key={photo}
              initial={{ clipPath: 'inset(100% 0% 0% 0% round 2.5rem)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 2.5rem)' }}
              exit={{ opacity: 0.99 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Photo id={photo} sizes="(min-width: 1024px) 45vw, 100vw" className="size-full" />
              {getPhoto(photo)?.kind === 'ai' && <span className="absolute top-5 left-5 flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-lime"><Sparkles className="size-3.5" aria-hidden />AI сурет</span>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
