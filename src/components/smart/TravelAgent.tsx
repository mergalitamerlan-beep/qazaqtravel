import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Info, Minus, Plus, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { useChat } from '@/context/ChatContext'
import { categoryLabels, paceLabels, seasonLabels, type Category, type Pace, type Season } from '@/data/destinations'
import { recommend, travelAdvice, type Preferences } from '@/lib/recommend'

const keys = <K extends string>(o: Record<K, string>) => Object.keys(o) as K[]

function Choice({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick} className={`h-11 rounded-full px-4.5 text-[0.95rem] font-semibold transition-colors duration-200 ${selected ? 'bg-lime text-ink' : 'bg-white/12 text-white hover:bg-white/22'}`}>
      {label}
    </button>
  )
}

export function TravelAgent() {
  const navigate = useNavigate()
  const { send, isLoading } = useChat()
  const [prefs, setPrefs] = useState<Preferences>({ interests: ['mountains', 'lakes'], season: 'summer', days: 3, pace: 'moderate' })
  const set = (patch: Partial<Preferences>) => setPrefs((p) => ({ ...p, ...patch }))

  const toggleInterest = (c: Category) => {
    const next = prefs.interests.includes(c) ? prefs.interests.filter((i) => i !== c) : [...prefs.interests, c]
    if (next.length > 0) set({ interests: next }) // кемінде бір қызығушылық қалады
  }

  const results = recommend(prefs).slice(0, 3)
  const advice = travelAdvice(prefs, results[0].destination)

  const askAi = () => {
    const interests = prefs.interests.map((i) => categoryLabels[i].toLowerCase()).join(', ')
    send(`${prefs.days} күнге маршрут құрып бер. Маусым: ${seasonLabels[prefs.season].toLowerCase()}. Қызығушылығым: ${interests}. Қарқын: ${paceLabels[prefs.pace].toLowerCase()}.`)
    navigate('/guide')
  }

  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-lift lg:grid-cols-[25rem_1fr]">
      <div className="space-y-7 bg-forest p-6 text-white md:p-9">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-lime text-ink"><Sparkles className="size-5.5" aria-hidden /></span>
          <h3 className="text-xl">Қалауыңызды айтыңыз</h3>
        </div>
        <fieldset>
          <legend className="mb-3 font-medium text-white/85">Не қызықтырады?</legend>
          <div className="flex flex-wrap gap-2">
            {keys<Category>(categoryLabels).map((c) => <Choice key={c} label={categoryLabels[c]} selected={prefs.interests.includes(c)} onClick={() => toggleInterest(c)} />)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-medium text-white/85">Қай мезгілде?</legend>
          <div className="flex flex-wrap gap-2">
            {keys<Season>(seasonLabels).map((s) => <Choice key={s} label={seasonLabels[s]} selected={prefs.season === s} onClick={() => set({ season: s })} />)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-medium text-white/85">Қарқыны қандай?</legend>
          <div className="flex flex-wrap gap-2">
            {keys<Pace>(paceLabels).map((p) => <Choice key={p} label={paceLabels[p]} selected={prefs.pace === p} onClick={() => set({ pace: p })} />)}
          </div>
        </fieldset>
        <div className="flex items-center justify-between gap-4">
          <span id="days-label" className="font-medium text-white/85">Неше күн?</span>
          <div className="flex items-center gap-2" role="group" aria-labelledby="days-label">
            <button type="button" aria-label="Күнді азайту" disabled={prefs.days <= 1} onClick={() => set({ days: prefs.days - 1 })} className="grid size-11 place-items-center rounded-full bg-white/12 hover:bg-white/22 disabled:opacity-40"><Minus className="size-4.5" /></button>
            <output className="w-12 text-center font-display text-3xl font-bold tabular-nums">{prefs.days}</output>
            <button type="button" aria-label="Күнді көбейту" disabled={prefs.days >= 14} onClick={() => set({ days: prefs.days + 1 })} className="grid size-11 place-items-center rounded-full bg-white/12 hover:bg-white/22 disabled:opacity-40"><Plus className="size-4.5" /></button>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-9">
        <h3 className="text-xl">Сізге сай бағыттар</h3>
        <ul className="mt-5 space-y-3" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map(({ destination: d, score, matched, caution }) => (
              <motion.li key={d.slug} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="grid grid-cols-[5rem_1fr] gap-4 rounded-3xl bg-cream p-3 sm:grid-cols-[7.5rem_1fr_auto] sm:items-center">
                <Photo id={d.slug} sizes="120px" className="h-full min-h-20 rounded-2xl" />
                <div className="min-w-0 py-1">
                  <p className="flex items-baseline justify-between gap-3 text-lg font-bold">
                    {d.name}
                    <span className="font-display text-forest tabular-nums"><span className="sr-only">Сәйкестігі </span>{score}%</span>
                  </p>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/10" aria-hidden>
                    <motion.div className="h-full rounded-full bg-forest" initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 0.5 }} />
                  </div>
                  <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-moss">
                    {matched.map((m) => <li key={m} className="flex items-center gap-1.5"><Check className="size-4 shrink-0 text-forest" aria-hidden />{m}</li>)}
                    {caution && <li className="flex items-center gap-1.5 font-medium text-[#85500f]"><Info className="size-4 shrink-0" aria-hidden />{caution}</li>}
                  </ul>
                </div>
                <Button to={`/destinations/${d.slug}`} variant="outline" className="col-span-2 h-11! px-5! sm:col-span-1">Толығырақ</Button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <h3 className="mt-8 text-xl">Кеңестер</h3>
        <ul className="mt-4 space-y-3">
          {advice.map((a) => <li key={a} className="border-l-2 border-lime pl-4 leading-relaxed">{a}</li>)}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button onClick={askAi} disabled={isLoading}>AI-дан маршрут сұрау</Button>
          <p className="max-w-xs text-sm text-moss">Пайыз қызығушылық, маусым, күн саны және қарқын бойынша есептеледі.</p>
        </div>
      </div>
    </div>
  )
}
