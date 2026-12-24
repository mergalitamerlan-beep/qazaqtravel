import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { ChatPanel } from './ChatPanel'

export function ChatWidget() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-3 z-50 origin-bottom-right sm:inset-x-auto sm:right-6 sm:bottom-6"
          >
            <ChatPanel onClose={() => setOpen(false)} className="h-[min(40rem,calc(100dvh-1.5rem))] w-full sm:w-[25rem]" />
          </motion.div>
        )}
      </AnimatePresence>
      {!open && (
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="AI көмекшіні ашу"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed right-4 bottom-4 z-30 flex h-13 items-center gap-2.5 rounded-full bg-ink px-5 font-semibold text-lime ring-1 ring-white/25 shadow-lift sm:right-6 sm:bottom-6"
        >
          <MessageCircle className="size-5" aria-hidden />
          AI Guide
        </motion.button>
      )}
    </>
  )
}
