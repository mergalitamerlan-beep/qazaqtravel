import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react'
import { DestinationModal } from '@/components/destinations/DestinationModal'
import { Photo } from '@/components/ui/Photo'
import { categoryLabels, destinations, seasonLabels, type Category, type Destination, type Season } from '@/data/destinations'

type Column = 'name' | 'region' | 'category' | 'season'

const columns: { id: Column; label: string; value: (d: Destination) => string }[] = [
  { id: 'name', label: 'Destination', value: (d) => d.name },
  { id: 'region', label: 'Region', value: (d) => d.region },
  { id: 'category', label: 'Category', value: (d) => d.categories.map((c) => categoryLabels[c]).join(', ') },
  { id: 'season', label: 'Best Season', value: (d) => d.seasons.map((s) => seasonLabels[s]).join(', ') },
]

export function DestinationTable() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | ''>('')
  const [season, setSeason] = useState<Season | ''>('')
  const [sort, setSort] = useState<{ column: Column; desc: boolean }>({ column: 'name', desc: false })
  const [selected, setSelected] = useState<Destination | null>(null)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const { value } = columns.find((c) => c.id === sort.column)!
    return destinations
      .filter((d) => (!category || d.categories.includes(category)) && (!season || d.seasons.includes(season)))
      .filter((d) => !q || columns.some((c) => c.value(d).toLowerCase().includes(q)))
      .sort((a, b) => value(a).localeCompare(value(b), 'kk') * (sort.desc ? -1 : 1))
  }, [query, category, season, sort])

  const reset = () => { setQuery(''); setCategory(''); setSeason('') }

  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
      <div className="flex flex-wrap gap-3 p-5 md:p-7">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">Іздеу</span>
          <Search className="pointer-events-none absolute top-1/2 left-4.5 size-4.5 -translate-y-1/2 text-moss" aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Атауы немесе өңірі" className="field w-full pl-12!" />
        </label>
        <select value={category} onChange={(e) => setCategory(e.target.value as Category | '')} aria-label="Санат" className="field">
          <option value="">Барлық санат</option>
          {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={season} onChange={(e) => setSeason(e.target.value as Season | '')} aria-label="Маусым" className="field">
          <option value="">Барлық маусым</option>
          {Object.entries(seasonLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[46rem] text-left">
          <caption className="sr-only">Туристік бағыттар кестесі. Бағанды сұрыптау үшін тақырыбын басыңыз.</caption>
          <thead className="bg-cream">
            <tr>
              {columns.map((c) => {
                const active = sort.column === c.id
                const Icon = !active ? ArrowUpDown : sort.desc ? ArrowDown : ArrowUp
                return (
                  <th key={c.id} scope="col" aria-sort={active ? (sort.desc ? 'descending' : 'ascending') : 'none'} className="px-3 py-2 first:pl-5 md:first:pl-7">
                    <button type="button" onClick={() => setSort({ column: c.id, desc: active && !sort.desc })} className="flex h-10 items-center gap-2 font-semibold hover:text-forest">
                      {c.label}<Icon className={`size-4 ${active ? 'text-forest' : 'text-moss/70'}`} aria-hidden />
                    </button>
                  </th>
                )
              })}
              <th scope="col"><span className="sr-only">Әрекет</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr key={d.slug} className="border-t border-ink/8 transition-colors hover:bg-cream/70">
                <th scope="row" className="py-3 pl-5 font-semibold md:pl-7">
                  <span className="flex items-center gap-4"><Photo id={d.slug} sizes="56px" className="size-14 shrink-0 rounded-2xl" />{d.name}</span>
                </th>
                {columns.slice(1).map((c) => <td key={c.id} className="px-3 py-3 text-moss">{c.value(d)}</td>)}
                <td className="py-3 pr-5 text-right md:pr-7">
                  <button type="button" onClick={() => setSelected(d)} aria-label={`Толығырақ: ${d.name}`} className="h-11 rounded-full px-5 font-semibold text-forest ring-1 ring-forest/30 transition-colors ring-inset hover:bg-lime hover:text-ink hover:ring-lime">Толығырақ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 ? (
        <div className="px-6 py-14 text-center">
          <p className="text-lg font-semibold">Бұл сүзгіге сай бағыт жоқ</p>
          <button type="button" onClick={reset} className="mt-3 font-semibold text-forest underline underline-offset-4">Сүзгілерді тазалау</button>
        </div>
      ) : (
        <p role="status" className="border-t border-ink/8 px-5 py-4 text-sm text-moss md:px-7">Көрсетілген бағыт саны: {rows.length} / {destinations.length}</p>
      )}
      {selected && <DestinationModal destination={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
