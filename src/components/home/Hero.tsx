import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Compass } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { heroRidge } from '@/data/heroRidge'
import { photoUrl } from '@/data/photos'

const ease = [0.22, 1, 0.36, 1] as const
/* Сурет 3:2. Қорап экранды толық жабады, сондықтан жота мен сөз әрдайым бір координатада тұрады. */
const box = 'absolute top-0 left-[58%] aspect-[3/2] w-[max(100vw,150svh)] -translate-x-[58%] md:left-1/2 md:-translate-x-1/2'
const src = { src: photoUrl('hero'), srcSet: `${photoUrl('hero', 'small')} 800w, ${photoUrl('hero')} 1920w`, sizes: 'max(100vw, 150vh)' }

/** Үш қабат: алыс таулар, «Kazakhstan» сөзі, алдыңғы жота. Сөз таудың артынан көтеріледі. */
export function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const far = useTransform(scrollY, [0, 900], [0, reduced ? 0 : 170])
  const word = useTransform(scrollY, [0, 900], [0, reduced ? 0 : 330])
  const near = useTransform(scrollY, [0, 900], [0, reduced ? 0 : 60])

  return (
    <section className="relative isolate h-[100svh] max-h-[66rem] min-h-[40rem] overflow-hidden bg-ink text-white">
      <motion.div style={{ y: far }} className="absolute inset-0">
        <img {...src} alt="Іле Алатауының қарлы шыңдары" fetchPriority="high" className={`${box} max-w-none object-cover`} />
        <div className="absolute inset-0 bg-linear-to-b from-ink/75 via-ink/25 via-35% to-transparent" />
      </motion.div>

      <motion.h1 lang="en" style={{ y: word }} className="absolute inset-0 font-display font-bold">
        <span className={`${box} block`}>
          <span className="absolute top-[38.3%] left-[58%] block w-[100vw] -translate-x-[58%] md:left-1/2 md:-translate-x-1/2">
            <motion.span
              className="absolute inset-x-0 bottom-0 block text-center"
              initial={{ y: '95%' }}
              animate={{ y: '9%' }}
              transition={{ duration: 1.5, delay: 0.15, ease }}
            >
              <span className="block pb-[1.4vw] text-[clamp(1.4rem,3.1vw,3.4rem)] leading-none font-semibold tracking-tight">Discover the Beauty of</span>{' '}
              <span className="block text-[18.4vw] leading-[0.74] tracking-[-0.055em]">Kazakhstan</span>
            </motion.span>
          </span>
        </span>
      </motion.h1>

      <motion.div style={{ y: near }} className="pointer-events-none absolute inset-0">
        <img {...src} alt="" className={`${box} max-w-none object-cover`} style={{ clipPath: heroRidge }} />
        <div className="absolute inset-x-0 bottom-0 h-[52%] bg-linear-to-t from-ink via-ink/70 to-transparent" />
      </motion.div>

      <motion.div
        className="shell absolute inset-x-0 bottom-0 flex flex-col gap-8 pb-28 md:pb-24 lg:flex-row lg:items-end lg:justify-between"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9, ease }}
      >
        <p className="max-w-2xl text-2xl leading-snug font-semibold text-balance md:text-4xl">
          Қазақстанның ғажайып әлемін ашыңыз — асқақ таулардан шексіз далаға дейін.
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button to="/destinations" variant="lime"><Compass className="size-5" aria-hidden />Explore Destinations</Button>
          <Button to="/#discover" variant="ghost">Discover More</Button>
        </div>
      </motion.div>
    </section>
  )
}
