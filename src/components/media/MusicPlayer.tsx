import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music2, Pause, Play, Volume1, Volume2, VolumeX, X } from 'lucide-react'

/** Музыка автоматты түрде қосылмайды: тек Play батырмасы басылғанда жүктеліп, ойнайды. */
export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null)
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.4)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (audio.current) audio.current.volume = volume
  }, [volume])

  // Музыка мен видео қатар ойнамайды: бірі қосылса, екіншісі тоқтайды.
  useEffect(() => {
    const pauseOthers = (e: Event) => {
      document.querySelectorAll<HTMLMediaElement>('audio, video').forEach((el) => { if (el !== e.target) el.pause() })
    }
    document.addEventListener('play', pauseOthers, true)
    return () => document.removeEventListener('play', pauseOthers, true)
  }, [])

  const toggle = () => {
    const el = audio.current
    if (!el) return
    if (el.paused) el.play().then(() => setFailed(false), () => setFailed(true))
    else el.pause()
  }

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2
  return (
    <div className="fixed bottom-4 left-4 z-30 text-white sm:bottom-6 sm:left-6">
      <audio ref={audio} src={`${import.meta.env.BASE_URL}audio/dala.mp3`} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.div
            key="panel"
            role="group"
            aria-label="Фондық музыка"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className="flex origin-bottom-left items-center gap-3 rounded-full bg-forest p-2 shadow-lift ring-1 ring-white/20"
          >
            <button type="button" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} className="grid size-11 place-items-center rounded-full bg-lime text-ink">
              {playing ? <Pause className="size-5 fill-current" /> : <Play className="size-5 translate-x-px fill-current" />}
            </button>
            <span className="hidden text-sm font-medium sm:block">{failed ? 'Аудио жүктелмеді' : 'Дала әуені'}</span>
            <VolumeIcon className="size-4.5 shrink-0" aria-hidden />
            <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} aria-label="Дыбыс деңгейі" className="range w-20 sm:w-24" />
            <button type="button" onClick={() => setOpen(false)} aria-label="Музыка панелін жинау" className="grid size-9 place-items-center rounded-full hover:bg-white/15">
              <X className="size-4" />
            </button>
          </motion.div>
        ) : (
          <motion.button
            key="toggle"
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Музыка панелін ашу"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.18 }}
            className="grid size-13 place-items-center rounded-full bg-forest shadow-lift ring-1 ring-white/20"
          >
            <Music2 className={`size-5 ${playing ? 'animate-pulse text-lime' : ''}`} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
