import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { OrnamentBand } from '@/components/ui/Ornament'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { dialogue, dialogueEnd, speakers } from '@/data/dialogue'
import { usePageTitle } from '@/lib/usePageTitle'

const media = `${import.meta.env.BASE_URL}video/`
const starts = dialogue.flatMap((turn) => turn.lines.map((line) => line.at))

export default function VideoPage() {
  usePageTitle('Видео')
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [current, setCurrent] = useState<number>()

  const playFrom = (time?: number) => {
    const el = video.current
    if (!el) return
    if (time !== undefined) {
      el.currentTime = time
      el.scrollIntoView({ block: 'center' })
    }
    // Ойнату үзілсе (мысалы, бірден Pause басылса) — бұл қате емес, файл қатесін onError ұстайды.
    el.play().catch(() => {})
  }

  const syncLine = () => {
    const time = video.current?.currentTime ?? 0
    setCurrent(time < dialogueEnd ? starts.findLast((at) => at <= time + 0.05) : undefined)
  }

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-28 pb-24 text-white md:pb-32">
        <div className="shell max-w-[71rem]!">
          <h1 className="text-[clamp(2.7rem,6vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.022em]">Туризм туралы тірі диалог</h1>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-white/85">Жанна мен Тамерлан туризмнің елге пайдасын, экологиялық саяхатты және виртуалды гидтерді талқылайды. Видео 2 минут 42 секундқа созылады.</p>
          <div className="relative mt-7 aspect-video overflow-hidden rounded-2xl bg-black shadow-lift ring-1 ring-white/15 md:rounded-card">
            <video
              ref={video}
              controls={started}
              playsInline
              preload="none"
              poster={`${media}poster.webp`}
              aria-label="Қазақстан туризмі: Жанна мен Тамерланның диалогы"
              onPlay={() => { setStarted(true); setFailed(false) }}
              onTimeUpdate={syncLine}
              onSeeked={syncLine}
              onError={() => setFailed(true)}
              className="size-full"
            >
              <source src={`${media}dialog-720.mp4`} type="video/mp4" media="(max-width: 767px)" />
              <source src={`${media}dialog-1080.mp4`} type="video/mp4" onError={() => setFailed(true)} />
            </video>
            {!started && (
              <button type="button" onClick={() => playFrom()} aria-label="Видеоны қосу" className="group absolute inset-0">
                <span className="absolute top-[66%] left-1/2 grid size-13 -translate-x-1/2 place-items-center rounded-full bg-lime text-ink shadow-lift transition-transform duration-300 group-hover:scale-108 md:size-20">
                  <Play className="size-6 translate-x-0.5 fill-current md:size-9" aria-hidden />
                </span>
              </button>
            )}
          </div>
          {failed && <p role="alert" className="mt-5 text-lg text-lime">Видео жүктелмеді. Интернетті тексеріп, бетті жаңартыңыз.</p>}
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/70">Жанна мен Тамерланның бейнесі және дауыстары жасанды интеллектпен жасалған. Фото авторлары видеоның соңында көрсетілген.</p>
        </div>
        <OrnamentBand className="absolute inset-x-0 bottom-0 text-lime" />
      </section>

      <section className="py-20 md:py-28">
        <div className="shell max-w-[71rem]!">
          <SectionHeading title="Диалогтың мәтіні" text="Сөйлемді бассаңыз, видео сол жерден ойнайды." />
          <ol className="space-y-5">
            {dialogue.map(({ speaker, lines }) => {
              const right = speaker === 'tamerlan'
              return (
                <li key={lines[0].at} className={`flex items-end gap-3 md:gap-4 ${right ? 'flex-row-reverse' : ''}`}>
                  <img src={`${media}${speaker}.webp`} alt="" width={160} height={160} loading="lazy" className="size-11 shrink-0 rounded-full object-cover md:size-16" />
                  <div className={`max-w-2xl rounded-card p-4 md:p-5 ${right ? 'rounded-br-md bg-forest text-white' : 'rounded-bl-md bg-white shadow-soft'}`}>
                    <p className={`px-2 text-sm font-semibold ${right ? 'text-lime' : 'text-moss'}`}>{speakers[speaker]}</p>
                    {lines.map(({ at, text }) => (
                      <button
                        key={at}
                        type="button"
                        onClick={() => playFrom(at)}
                        aria-current={current === at ? 'true' : undefined}
                        className={`mt-1 block w-full rounded-xl px-2 py-1.5 text-left text-lg leading-relaxed transition-colors ${current === at ? 'bg-lime text-ink' : right ? 'hover:bg-white/12' : 'hover:bg-cream'}`}
                      >
                        {text}
                      </button>
                    ))}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </>
  )
}
