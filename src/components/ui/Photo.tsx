import { useState } from 'react'
import { Mountain } from 'lucide-react'
import { getPhoto, photoUrl } from '@/data/photos'

interface Props {
  id: string
  className?: string
  imgClassName?: string
  sizes?: string
  eager?: boolean
}

/** Адаптивті сурет. Файл жүктелмесе, орнына бейтарап фон көрсетіледі. */
export function Photo({ id, className = '', imgClassName = '', sizes = '(min-width: 1024px) 33vw, 100vw', eager }: Props) {
  const [failed, setFailed] = useState(false)
  const info = getPhoto(id)
  return (
    <div className={`overflow-hidden bg-forest ${className}`}>
      {failed || !info ? (
        <div className="grid size-full place-items-center bg-linear-to-br from-forest to-ink text-lime/60">
          <Mountain className="size-10" aria-hidden />
        </div>
      ) : (
        <img
          src={photoUrl(id)}
          srcSet={`${photoUrl(id, 'small')} 800w, ${photoUrl(id)} ${info.width}w`}
          sizes={sizes}
          alt={info.title}
          width={info.width}
          height={info.height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={`size-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}
