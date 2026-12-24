import { useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

interface Props {
  label: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}

/** Нативті <dialog>: фокусты ұстау мен Esc пернесін браузердің өзі орындайды. */
export function Modal({ label, onClose, children, wide }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.documentElement.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      className={`m-auto max-h-[92dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-card bg-transparent backdrop:bg-ink/75 backdrop:backdrop-blur-sm ${wide ? 'max-w-5xl' : 'max-w-2xl'}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-white"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Жабу"
          className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition-colors hover:bg-lime"
        >
          <X className="size-5" />
        </button>
        {children}
      </motion.div>
    </dialog>
  )
}
