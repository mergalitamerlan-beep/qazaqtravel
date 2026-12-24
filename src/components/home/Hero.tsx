import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Compass } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'

const rise = {
  hidden: { opacity: 0, y: 32 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
}

export function Hero() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 900], [0, reduced ? 0 : 160])

  return (
    <section className="relative isolate flex min-h-[40rem] items-end overflow-hidden bg-ink text-white" style={{ height: '100svh', maxHeight: '64rem' }}>
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <motion.div className="size-full" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}>
          <Photo id="hero" eager sizes="100vw" className="size-full" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/20 to-ink/45" />
      <motion.div className="shell pb-28 md:pb-20" initial="hidden" animate="shown" transition={{ staggerChildren: 0.13, delayChildren: 0.15 }}>
        <motion.h1 variants={rise} lang="en" className="max-w-5xl font-display text-[clamp(2.9rem,8.2vw,7.25rem)] leading-[0.96] font-bold tracking-[-0.045em]">
          Discover the Beauty of Kazakhstan
        </motion.h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.p variants={rise} className="max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
            Қазақстанның ғажайып әлемін ашыңыз — асқақ таулардан шексіз далаға дейін.
          </motion.p>
          <motion.div variants={rise} className="flex flex-wrap gap-3">
            <Button to="/destinations" variant="lime"><Compass className="size-5" aria-hidden />Explore Destinations</Button>
            <Button to="/#discover" variant="ghost">Discover More</Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
