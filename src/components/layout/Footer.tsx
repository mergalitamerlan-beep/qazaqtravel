import { Link } from 'react-router-dom'
import { author, navigation } from '@/config/site'
import { destinations } from '@/data/destinations'
import { OrnamentBand } from '@/components/ui/Ornament'
import { Logo } from './Logo'

const credits = [
  [author.names.length > 1 ? 'Авторлар' : 'Автор', author.names.join(', ')],
  ['Пән', author.subject],
  ['Оқу орны', author.university],
  ['Факультет', author.faculty],
  ['Мамандық', author.specialty],
]

const linkClass = 'text-white/75 transition-colors hover:text-lime'

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <OrnamentBand className="bg-lime text-forest" />
      <div className="shell grid gap-12 pt-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.6fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs leading-relaxed text-white/75">Қазақстан туризмі — виртуалды гид. Бағыт таңдаңыз, маршрут құрыңыз, жолға шығыңыз.</p>
        </div>
        <nav aria-label="Сайт бөлімдері">
          <h2 className="mb-4 font-semibold">Бөлімдер</h2>
          <ul className="space-y-2.5">
            {navigation.map((n) => <li key={n.to}><Link to={n.to} className={linkClass}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Танымал бағыттар">
          <h2 className="mb-4 font-semibold">Бағыттар</h2>
          <ul className="space-y-2.5">
            {destinations.slice(0, 5).map((d) => <li key={d.slug}><Link to={`/destinations/${d.slug}`} className={linkClass}>{d.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-semibold">Жоба туралы мәлімет</h2>
          <dl className="space-y-2.5">
            {credits.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-3">
                <dt className="text-white/60">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="shell mt-14">
        <p className="text-sm text-white/70">© 2026 QazaqTravel.</p>
      </div>
      {/* Соңғы белгі: брендтің үлкен жазуы экранның төменгі жиегінен шығып тұр */}
      <p aria-hidden className="mt-6 -mb-[2.8vw] text-center font-display text-[17.4vw] leading-[0.8] font-bold tracking-[-0.06em] whitespace-nowrap text-forest select-none max-sm:mb-16">QazaqTravel</p>
    </footer>
  )
}
