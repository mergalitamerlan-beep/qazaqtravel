import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Bot, Trash2, X } from 'lucide-react'
import { useChat } from '@/context/ChatContext'
import { RichText } from './RichText'

export const suggestions = [
  'Күзде 5 күнге маршрут құрып бер',
  'Көлсай көлдеріне қалай жетемін?',
  'Қыста қайда барған дұрыс?',
  'Маңғыстауға не алып бару керек?',
]

interface Props {
  onClose?: () => void
  className?: string
}

export function ChatPanel({ onClose, className = '' }: Props) {
  const { messages, mode, isLoading, error, send, clear } = useChat()
  const [draft, setDraft] = useState('')
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, isLoading])

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (!draft.trim() || isLoading) return
    send(draft)
    setDraft('')
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
  }

  const waiting = isLoading && messages.at(-1)?.role === 'user'
  return (
    <section aria-label="QazaqTravel AI Assistant" className={`flex flex-col overflow-hidden rounded-card bg-white text-ink shadow-lift ${className}`}>
      <header className="flex items-center gap-2.5 bg-forest px-3.5 py-3.5 text-white">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-lime text-ink"><Bot className="size-6" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[0.95rem] leading-tight sm:text-base">QazaqTravel AI Assistant</h2>
          <p className="mt-0.5 text-sm text-white/80">{mode === 'live' ? 'AI байланыста' : 'Демо режим'}</p>
        </div>
        <button type="button" onClick={clear} disabled={messages.length === 0} aria-label="Чатты тазалау" title="Чатты тазалау" className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/15 disabled:opacity-40">
          <Trash2 className="size-4.5" />
        </button>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Чатты жабу" className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/15"><X className="size-5" /></button>
        )}
      </header>

      <div ref={scroller} role="log" aria-live="polite" aria-busy={isLoading} className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 text-[0.95rem] leading-relaxed">
        {messages.length === 0 && (
          <div>
            <div className="max-w-[88%] rounded-3xl rounded-tl-md bg-cream px-4 py-3">Сәлеметсіз бе! Қазақстан бойынша сапарыңызды бірге жоспарлайық. Қай маусымда, неше күнге шығасыз?</div>
            <div className="mt-4 flex flex-col items-start gap-2">
              {suggestions.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full px-4 py-2 text-left text-sm font-medium text-forest ring-1 ring-forest/30 transition-colors hover:bg-forest hover:text-white">{s}</button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m) => (
          <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className={m.role === 'user' ? 'flex justify-end' : ''}>
            <div className={m.role === 'user' ? 'max-w-[85%] rounded-3xl rounded-br-md bg-forest px-4 py-3 whitespace-pre-wrap text-white' : 'max-w-[92%] rounded-3xl rounded-tl-md bg-cream px-4 py-3'}>
              {m.role === 'user' ? m.content : <RichText text={m.content} />}
            </div>
          </motion.div>
        ))}
        {waiting && (
          <div role="status" aria-label="Жауап дайындалуда" className="flex w-fit gap-1.5 rounded-3xl rounded-tl-md bg-cream px-5 py-4">
            {[0, 1, 2].map((i) => (
              <motion.span key={i} className="size-2 rounded-full bg-forest" animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.16 }} />
            ))}
          </div>
        )}
        {error && <p role="alert" className="rounded-2xl bg-[#fbeedd] px-4 py-3 text-sm text-[#6b3d0c]">{error}</p>}
      </div>

      <form onSubmit={submit} className="flex items-end gap-2 border-t border-ink/10 p-3">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          rows={1}
          autoFocus={Boolean(onClose)}
          maxLength={2000}
          placeholder="Сұрағыңызды жазыңыз"
          aria-label="Хабар мәтіні"
          className="field-sizing-content max-h-32 min-h-12 flex-1 resize-none rounded-3xl bg-cream px-4 py-3 leading-6"
        />
        <button type="submit" disabled={!draft.trim() || isLoading} aria-label="Жіберу" className="grid size-12 shrink-0 place-items-center rounded-full bg-lime text-ink transition enabled:hover:scale-105 disabled:opacity-45">
          <ArrowUp className="size-5" />
        </button>
      </form>
    </section>
  )
}
