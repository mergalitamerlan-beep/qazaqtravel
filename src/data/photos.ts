import credits from './photo-credits.json'

export interface PhotoInfo {
  id: string
  title: string
  kind: 'photo' | 'ai'
  author: string
  license: string
  source: string
  width: number
  height: number
}

/** public/images/<id>.webp (1920 px) және <id>-sm.webp (800 px) */
export const photos = credits as PhotoInfo[]
const byId = new Map(photos.map((p) => [p.id, p]))

export const getPhoto = (id: string) => byId.get(id)
export const photoUrl = (id: string, size: 'full' | 'small' = 'full') =>
  `${import.meta.env.BASE_URL}images/${id}${size === 'small' ? '-sm' : ''}.webp`

/** Бағыт бетіндегі суреттер: <slug>, <slug>-2, … */
export const photosOf = (slug: string) => photos.filter((p) => p.id === slug || new RegExp(`^${slug}-\\d+$`).test(p.id))
