import 'dotenv/config'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import Anthropic from '@anthropic-ai/sdk'
import express, { type NextFunction, type Request, type Response } from 'express'
import { rateLimit } from './rateLimit.ts'
import { systemPrompt } from './prompt.ts'

const PORT = Number(process.env.PORT ?? 8787)
const HOST = process.env.HOST ?? '127.0.0.1'
const MODEL = process.env.AI_MODEL || 'claude-opus-5-6'

// Бос жол SDK үшін «кілт бар» дегенді білдіреді, сондықтан алып тастаймыз.
if (!process.env.ANTHROPIC_API_KEY) delete process.env.ANTHROPIC_API_KEY
const hasCredentials = Boolean(
  process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE,
)
const client = hasCredentials ? new Anthropic() : null

const MAX_MESSAGES = 20
const MAX_LENGTH = 4000

/** Клиенттен келген дерекке сенбейміз: тек рөлі мен мәтіні дұрыс хабарлар өтеді. */
function parseMessages(body: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  const list = (body as { messages?: unknown } | undefined)?.messages
  if (!Array.isArray(list) || list.length === 0) return null
  const messages: Anthropic.Beta.BetaMessageParam[] = []
  for (const item of list.slice(-MAX_MESSAGES) as { role?: unknown; content?: unknown }[]) {
    const { role, content } = item ?? {}
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || !content.trim()) return null
    messages.push({ role, content: content.slice(0, MAX_LENGTH) })
  }
  while (messages[0]?.role === 'assistant') messages.shift()
  return messages.at(-1)?.role === 'user' ? messages : null
}

function explain(error: unknown): { status: number; message: string } {
  if (error instanceof Anthropic.AuthenticationError) return { status: 502, message: 'AI кілті жарамсыз.' }
  if (error instanceof Anthropic.RateLimitError) return { status: 429, message: 'AI қызметі қазір бос емес.' }
  if (error instanceof Anthropic.APIConnectionError) return { status: 502, message: 'AI қызметімен байланыс жоқ.' }
  return { status: 502, message: 'AI қызметі жауап бермеді.' }
}

const app = express()
app.disable('x-powered-by')
app.use(express.json({ limit: '128kb' }))

app.get('/api/status', (_req, res) => {
  res.json({ mode: client ? 'live' : 'demo' })
})

app.post('/api/chat', rateLimit({ limit: 20, windowMs: 60_000 }), async (req, res) => {
  if (!client) {
    res.status(503).json({ error: 'AI кілті бапталмаған.' })
    return
  }
  const messages = parseMessages(req.body)
  if (!messages) {
    res.status(400).json({ error: 'Хабар пішімі дұрыс емес.' })
    return
  }

  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 8000,
    output_config: { effort: 'low' },
    system: [{ type: 'text', text: systemPrompt, cache_control: { type: 'ephemeral' } }],
    messages,
    // Негізгі модель жауаптан бас тартса, API сұрауды резервтік модельге өзі жібереді.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
  })
  res.on('close', () => stream.abort())

  try {
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        if (!res.headersSent) {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
        }
        res.write(event.delta.text)
      }
    }
    const final = await stream.finalMessage()
    if (final.stop_reason === 'refusal') {
      const text = 'Бұл сұраққа жауап бере алмаймын. Қазақстан бойынша саяхат туралы сұраңызшы.'
      if (res.headersSent) res.write(`\n\n${text}`)
      else res.type('text/plain').write(text)
    }
    res.end()
  } catch (error) {
    if (res.destroyed) return
    console.error('[ai]', error instanceof Error ? error.message : error)
    const { status, message } = explain(error)
    if (res.headersSent) res.end(`\n\n${message}`)
    else res.status(status).json({ error: message })
  }
})

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Мұндай endpoint жоқ.' })
})

// npm run build кейін осы сервер сайттың өзін де таратады.
const dist = fileURLToPath(new URL('../dist', import.meta.url))
if (existsSync(dist)) {
  app.use(express.static(dist))
  app.use((_req, res) => res.sendFile('index.html', { root: dist }))
}

app.use((_error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  res.status(400).json({ error: 'Сұрау дұрыс емес.' })
})

app.listen(PORT, HOST, () => {
  console.log(`QazaqTravel API: http://${HOST}:${PORT} (${client ? `AI режимі, ${MODEL}` : 'демо режим, кілт жоқ'})`)
})
