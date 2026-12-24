import { Link } from 'react-router-dom'
import { destinations } from '@/data/destinations'

const months = ['Қаң', 'Ақп', 'Нау', 'Сәу', 'Мам', 'Мау', 'Шіл', 'Там', 'Қыр', 'Қаз', 'Қар', 'Жел']
const counts = months.map((_, i) => destinations.filter((d) => d.months.includes(i + 1)).length)

/** Бағыт × ай: қай айда қайда барған дұрыс. */
export function SeasonCalendar() {
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[44rem] border-separate border-spacing-x-1 border-spacing-y-1.5 text-sm">
        <thead>
          <tr>
            <th scope="col" className="w-40 text-left font-medium text-moss">Бағыт</th>
            {months.map((m) => <th key={m} scope="col" className="pb-1 font-medium text-moss">{m}</th>)}
          </tr>
        </thead>
        <tbody>
          {destinations.map((d) => (
            <tr key={d.slug}>
              <th scope="row" className="text-left text-base font-semibold"><Link to={`/destinations/${d.slug}`} className="hover:text-forest hover:underline">{d.name}</Link></th>
              {months.map((m, i) => {
                const good = d.months.includes(i + 1)
                return (
                  <td key={m} title={`${d.name}, ${m}: ${good ? 'қолайлы' : 'маусымнан тыс'}`} className={`h-9 rounded-lg ${good ? 'bg-[#2A8A66]' : 'bg-cream'}`}>
                    <span className="sr-only">{good ? 'қолайлы' : 'маусымнан тыс'}</span>
                  </td>
                )
              })}
            </tr>
          ))}
          <tr>
            <th scope="row" className="pt-2 text-left font-medium text-moss">Қолайлы бағыт саны</th>
            {counts.map((c, i) => <td key={months[i]} className="pt-2 text-center text-base font-bold tabular-nums">{c}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  )
}
