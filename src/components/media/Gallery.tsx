import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Photo } from '@/components/ui/Photo'
import { photoUrl, type PhotoInfo } from '@/data/photos'

export function Gallery({ items }: { items: PhotoInfo[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const isOpen = index !== null
  const count = items.length
  const isRow = count <= 3

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (step) setIndex((i) => (i === null ? i : (i + step + count) % count))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, count])

  const current = index === null ? null : items[index]
  const move = (step: number) => setIndex((i) => (i === null ? i : (i + step + count) % count))
  const arrow = 'absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition-colors hover:bg-lime'

  return (
    <>
      <ul className={isRow ? 'grid gap-4 sm:grid-cols-3 md:gap-5' : 'gap-4 columns-2 md:gap-5 lg:columns-4'}>
        {items.map((p, i) => (
          <li key={p.id} className={isRow ? '' : 'mb-4 break-inside-avoid md:mb-5'}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Үлкейту: ${p.title}`} className="group relative block w-full overflow-hidden rounded-3xl">
              <div style={{ aspectRatio: isRow ? '3 / 2' : `${p.width} / ${p.height}` }}>
                <Photo id={p.id} sizes={isRow ? '(min-width: 640px) 33vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} className="size-full" imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-106" />
              </div>
              {p.kind === 'ai' && (
                <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-lime"><Sparkles className="size-3.5" aria-hidden />AI сурет</span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {current && (
        <Modal wide label={current.title} onClose={() => setIndex(null)}>
          <div className="relative bg-ink">
            <img src={photoUrl(current.id)} alt={current.title} className="mx-auto max-h-[72dvh] w-full object-contain" />
            <button type="button" onClick={() => move(-1)} aria-label="Алдыңғы сурет" className={`${arrow} left-4`}><ChevronLeft className="size-6" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Келесі сурет" className={`${arrow} right-4`}><ChevronRight className="size-6" /></button>
          </div>
          <div className="px-6 py-5">
            <p className="font-semibold">{current.title}</p>
            <p className="mt-1 text-sm text-moss">
              {current.kind === 'ai' ? 'AI арқылы жасалған сурет, нақты фото емес. ' : ''}
              {current.author}, {current.license}.{' '}
              {current.source && <a href={current.source} target="_blank" rel="noreferrer" className="font-medium text-forest underline">Дереккөз</a>}
            </p>
          </div>
        </Modal>
      )}
    </>
  )
}
