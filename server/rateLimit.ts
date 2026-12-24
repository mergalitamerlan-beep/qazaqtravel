import type { NextFunction, Request, Response } from 'express'

/** Бір IP-ден келетін сұрау санын шектейді: ақылы API-ді шамадан тыс қолданудан қорғайды. */
export function rateLimit({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>()
  setInterval(() => {
    const now = Date.now()
    for (const [ip, entry] of hits) if (entry.resetAt < now) hits.delete(ip)
  }, windowMs).unref()

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now()
    const ip = req.ip ?? 'unknown'
    const entry = hits.get(ip)
    if (!entry || entry.resetAt < now) hits.set(ip, { count: 1, resetAt: now + windowMs })
    else if (++entry.count > limit) {
      res.status(429).json({ error: 'Сұрау тым көп. Бір минуттан кейін қайталаңыз.' })
      return
    }
    next()
  }
}
