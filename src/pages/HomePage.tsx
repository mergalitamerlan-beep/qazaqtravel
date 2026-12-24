import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ElevationProfile } from '@/components/home/ElevationProfile'
import { Hero } from '@/components/home/Hero'
import { PlacePanels } from '@/components/home/PlacePanels'
import { Reasons } from '@/components/home/Reasons'
import { RouteExplorer } from '@/components/home/RouteExplorer'
import { Button } from '@/components/ui/Button'
import { Shanyrak } from '@/components/ui/Ornament'
import { Photo } from '@/components/ui/Photo'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { usePageTitle } from '@/lib/usePageTitle'

export function HomePage() {
  usePageTitle('Қазақстан туризмі')
  const { hash, key } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, key])

  return (
    <>
      <Hero />

      <section id="discover" className="bg-ink pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="shell">
          <SectionHeading light title="Сегіз жер, сегіз әлем" text="Тау көлі, ақ шатқал, ән салатын құм, ежелгі қала. Панельді ашып, өзіңізге жақынын табыңыз." action={<Button to="/destinations" variant="ghost">Барлық бағыттар</Button>} />
        </div>
        <PlacePanels />
      </section>

      <Reasons />
      <ElevationProfile />

      <section className="shell py-20 md:py-32">
        <SectionHeading title="Дайын маршруттар" text="Күн санына қарай таңдаңыз. Әр аялдаманың толық сипаттамасы бар." />
        <RouteExplorer />
      </section>

      <section className="relative isolate overflow-hidden bg-forest text-white">
        <Photo id="cta" sizes="100vw" className="absolute inset-0 -z-20 size-full" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest via-forest/85 to-forest/25" />
        <Shanyrak className="absolute top-1/2 -right-40 -z-10 size-[34rem] -translate-y-1/2 text-lime/90 max-md:opacity-25 md:-right-24 md:size-[44rem]" />
        <div className="shell py-24 md:py-40">
          <h2 className="max-w-3xl text-[clamp(2.6rem,6.4vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.022em]">Қайда барарыңызды білмейсіз бе?</h2>
          <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/90">Маусымды, күн санын және қызығушылығыңызды айтыңыз, Smart Travel сізге сай бағытты есептеп береді.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/smart-travel" variant="lime">Бағыт таңдау</Button>
            <Button to="/guide" variant="ghost">AI гидтен сұрау</Button>
          </div>
        </div>
      </section>
    </>
  )
}
