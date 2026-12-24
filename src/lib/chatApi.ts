import { demoReply } from './demoAssistant.ts'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export type ChatMode = 'live' | 'demo'

/** Сервер AI кілтімен іске қосылған ба? Сервер жоқ болса — демо. */
export async function fetchMode(): Promise<ChatMode> {
  // GitHub Pages-те сервер жоқ, сондықтан бірден демо режим
  if (import.meta.env.MODE === 'pages') return 'demo'
  try {
    const response = await fetch('/api/status')
    if (!response.ok) return 'demo'
    const data = (await response.json()) as { mode?: string }
    return data.mode === 'live' ? 'live' : 'demo'
  } catch {
    return 'demo'
  }
}

/** Нақты AI: сервердегі /api/chat жауапты мәтін ағыны ретінде қайтарады. */
export async function streamLive(history: ChatMessage[], onText: (full: string) => void, signal: AbortSignal) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
    signal,
  })
  if (!response.ok || !response.body) {
    const data = (await response.json().catch(() => ({}))) as { error?: string }
    throw new Error(data.error ?? 'AI қызметі жауап бермеді.')
  }
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  let full = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    full += value
    onText(full)
  }
  if (!full.trim()) throw new Error('AI бос жауап қайтарды.')
}

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const abort = () => reject(new DOMException('Aborted', 'AbortError'))
    if (signal.aborted) return abort()
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      resolve()
    }, ms)
    signal.addEventListener('abort', () => { clearTimeout(timer); abort() }, { once: true })
  })

/** Демо режим: дайын жауапты сөз-сөзімен шығарады. */
export async function streamDemo(question: string, onText: (full: string) => void, signal: AbortSignal) {
  const words = demoReply(question).split(/(?<=\s)/)
  await wait(650, signal)
  let full = ''
  for (let i = 0; i < words.length; i += 3) {
    full += words.slice(i, i + 3).join('')
    onText(full)
    await wait(32, signal)
  }
}
