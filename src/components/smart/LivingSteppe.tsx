import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { drawSteppe } from './steppeScene'

const captions: [until: number, text: string][] = [
  [5, 'Түн. Қала шамынан алыс далада Құс жолы анық көрінеді.'],
  [8, 'Таң. Бүркіттер жылы ауа ағынымен биікке көтеріледі.'],
  [17, 'Күндіз. Жусан мен боз көде желмен бірге толқиды.'],
  [20.5, 'Кеш. Күн батқанда шыңдар қызғылт түске боялады.'],
  [24.1, 'Түн. Киіз үйлердің терезесінен от жылтырайды.'],
]

export function LivingSteppe() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hour, setHour] = useState(18.4)
  const live = useRef({ hour, time: 40 })
  const redraw = useRef(() => {})

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    let frame = 0
    let last = 0
    let visible = false
    let shownHour = live.current.hour

    const draw = () => {
      const { width, height } = el.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio, 1.5)
      const w = Math.round(width * ratio)
      const h = Math.round(height * ratio)
      if (el.width !== w || el.height !== h) { el.width = w; el.height = h }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      drawSteppe(ctx, width, height, live.current.hour, live.current.time)
    }
    redraw.current = draw

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      live.current.time += dt
      live.current.hour = (live.current.hour + dt * 0.35) % 24 // бір тәулік ≈ 70 секунд
      if (Math.abs(live.current.hour - shownHour) > 0.1) {
        shownHour = live.current.hour
        setHour(shownHour)
      }
      draw()
      frame = requestAnimationFrame(tick)
    }
    const update = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (visible && playing) frame = requestAnimationFrame(tick)
      else draw()
    }
    // Экраннан тыс кезде процессорды босқа жүктемейміз
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    seen.observe(el)
    const resized = new ResizeObserver(draw)
    resized.observe(el)
    return () => { cancelAnimationFrame(frame); seen.disconnect(); resized.disconnect() }
  }, [playing])

  const clock = `${String(Math.floor(hour)).padStart(2, '0')}:${String(Math.floor((hour % 1) * 6) * 10).padStart(2, '0')}`
  const caption = captions.find(([until]) => hour < until)![1]
  return (
    <figure className="relative overflow-hidden rounded-[2rem] bg-ink shadow-lift">
      <canvas ref={canvas} role="img" aria-label="Дала көрінісі: қарлы таулар, киіз үйлер, бүркіттер және тәулік уақытына қарай өзгеретін аспан" className="block h-[30rem] w-full md:h-[38rem]" />
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-5 bg-linear-to-t from-ink/90 to-transparent p-5 pt-24 text-white md:flex-row md:items-center md:justify-between md:p-8 md:pt-28">
        <p className="max-w-md text-lg leading-snug font-medium">{caption}</p>
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Анимацияны тоқтату' : 'Анимацияны қосу'} className="grid size-12 shrink-0 place-items-center rounded-full bg-lime text-ink">
            {playing ? <Pause className="size-5 fill-current" /> : <Play className="size-5 translate-x-px fill-current" />}
          </button>
          <span className="w-16 font-display text-xl font-bold tabular-nums">{clock}</span>
          <input
            type="range" min={0} max={23.9} step={0.1} value={hour}
            onChange={(e) => { const v = Number(e.target.value); live.current.hour = v; setHour(v); redraw.current() }}
            aria-label="Тәулік уақыты" aria-valuetext={clock}
            className="range w-full md:w-56"
          />
        </div>
      </figcaption>
    </figure>
  )
}
