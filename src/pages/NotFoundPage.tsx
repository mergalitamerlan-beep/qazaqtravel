import { Button } from '@/components/ui/Button'
import { usePageTitle } from '@/lib/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Бет табылмады')
  return (
    <section className="grid min-h-[80dvh] place-items-center bg-ink px-6 pt-24 text-center text-white">
      <div>
        <h1 className="text-4xl md:text-6xl">Бұл соқпақ картада жоқ</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-white/80">Мекенжай қате жазылған немесе бет көшірілген. Бағыттар тізімінен қайта бастаңыз.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/destinations" variant="lime">Бағыттарды ашу</Button>
          <Button to="/" variant="ghost">Басты бет</Button>
        </div>
      </div>
    </section>
  )
}
