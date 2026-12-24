import { Link } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight" aria-label="QazaqTravel, басты бет">
      <svg viewBox="0 0 64 64" className="size-9" aria-hidden>
        <rect width="64" height="64" rx="20" fill="#C9E66B" />
        <circle cx="43" cy="21" r="6" fill="#174D3B" />
        <path d="M8 47 24 24l9 13 6-8 17 18Z" fill="#174D3B" />
      </svg>
      QAZAQTRAVEL
    </Link>
  )
}
