import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { fetchMode, streamDemo, streamLive, type ChatMessage, type ChatMode } from '@/lib/chatApi'

interface ChatState {
  messages: ChatMessage[]
  mode: ChatMode
  isLoading: boolean
  error: string | null
  send: (text: string) => void
  clear: () => void
}

const STORAGE_KEY = 'qazaqtravel.chat'
const ChatContext = createContext<ChatState | null>(null)

function restore(): ChatMessage[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(saved) ? (saved as ChatMessage[]) : []
  } catch {
    return []
  }
}

/** Қалқымалы терезе мен AI Guide беті бір әңгімені бөліседі. */
export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>(restore)
  const [mode, setMode] = useState<ChatMode>('demo')
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const controller = useRef<AbortController | null>(null)

  useEffect(() => {
    void fetchMode().then(setMode)
  }, [])

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // жеке режимде сақтау мүмкін болмауы ықтимал, чат онсыз да жұмыс істейді
    }
  }, [messages])

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text || controller.current) return
      const abort = new AbortController()
      controller.current = abort
      const question: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: text }
      const answerId = crypto.randomUUID()
      const history = [...messages, question]
      setMessages(history)
      setLoading(true)
      setError(null)

      const onText = (content: string) => {
        if (!abort.signal.aborted) setMessages([...history, { id: answerId, role: 'assistant', content }])
      }

      const run = mode === 'live' ? streamLive(history, onText, abort.signal) : streamDemo(text, onText, abort.signal)
      run
        .catch(async (reason: unknown) => {
          if (abort.signal.aborted) return
          setError(`${reason instanceof Error ? reason.message : 'Белгісіз қате.'} Жауап демо режимде берілді.`)
          await streamDemo(text, onText, abort.signal).catch(() => undefined)
        })
        .finally(() => {
          if (controller.current !== abort) return
          controller.current = null
          setLoading(false)
        })
    },
    [messages, mode],
  )

  const clear = useCallback(() => {
    controller.current?.abort()
    controller.current = null
    setMessages([])
    setLoading(false)
    setError(null)
  }, [])

  const value = useMemo(
    () => ({ messages, mode, isLoading, error, send, clear }),
    [messages, mode, isLoading, error, send, clear],
  )
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const value = useContext(ChatContext)
  if (!value) throw new Error('useChat тек ChatProvider ішінде қолданылады')
  return value
}
