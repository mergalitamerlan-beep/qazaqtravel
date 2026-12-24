/** «Тірі дала» анимациясының суретшісі: бәрі canvas-та кодпен салынады. */

type RGB = [number, number, number]
interface Tone { hour: number; top: RGB; bottom: RGB; far: RGB; near: RGB }

const tones: Tone[] = [
  { hour: 0, top: [8, 18, 34], bottom: [24, 46, 66], far: [26, 46, 60], near: [8, 22, 20] },
  { hour: 4.5, top: [16, 34, 58], bottom: [70, 82, 104], far: [44, 62, 80], near: [12, 30, 26] },
  { hour: 6.5, top: [92, 134, 160], bottom: [250, 200, 150], far: [146, 142, 152], near: [40, 66, 44] },
  { hour: 9, top: [92, 162, 196], bottom: [222, 236, 226], far: [140, 172, 180], near: [66, 104, 56] },
  { hour: 15, top: [86, 158, 196], bottom: [228, 236, 216], far: [138, 170, 176], near: [78, 112, 54] },
  { hour: 18.5, top: [84, 108, 146], bottom: [252, 176, 110], far: [150, 122, 126], near: [66, 72, 38] },
  { hour: 20.5, top: [30, 48, 84], bottom: [150, 98, 104], far: [70, 72, 98], near: [20, 38, 32] },
  { hour: 24, top: [8, 18, 34], bottom: [24, 46, 66], far: [26, 46, 60], near: [8, 22, 20] },
]

const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB
const css = (c: RGB, alpha = 1) => `rgb(${c.map(Math.round).join(' ')} / ${alpha})`

function toneAt(hour: number) {
  const i = Math.max(1, tones.findIndex((t) => t.hour >= hour))
  const a = tones[i - 1]
  const b = tones[i]
  const t = (hour - a.hour) / (b.hour - a.hour)
  return { top: mix(a.top, b.top, t), bottom: mix(a.bottom, b.bottom, t), far: mix(a.far, b.far, t), near: mix(a.near, b.near, t) }
}

/** Тұрақты псевдо-кездейсоқ сан: сахна әр кадрда бірдей қалады. */
const rand = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}
const noise = (x: number, seed: number) => {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  return rand(i + seed * 57) * (1 - u) + rand(i + 1 + seed * 57) * u
}
const ridge = (x: number, seed: number) => noise(x, seed) * 0.6 + noise(x * 2.3, seed + 1) * 0.27 + noise(x * 5.7, seed + 2) * 0.13

const layers = [
  { base: 0.64, height: 0.62, scale: 6.4, seed: 3, depth: 0, speed: 4 },
  { base: 0.67, height: 0.24, scale: 4.1, seed: 11, depth: 0.3, speed: 8 },
  { base: 0.74, height: 0.13, scale: 2.7, seed: 23, depth: 0.58, speed: 14 },
  { base: 0.82, height: 0.07, scale: 1.7, seed: 41, depth: 0.82, speed: 0 },
]

export function drawSteppe(ctx: CanvasRenderingContext2D, w: number, h: number, hour: number, time: number) {
  const tone = toneAt(hour)
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72)
  sky.addColorStop(0, css(tone.top))
  sky.addColorStop(1, css(tone.bottom))
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)

  const night = Math.max(0, Math.min(1, hour < 12 ? (6 - hour) / 2 : (hour - 19.5) / 1.8))
  if (night > 0) {
    for (let i = 0; i < 170; i++) {
      ctx.globalAlpha = night * (0.35 + 0.6 * Math.abs(Math.sin(time * (0.4 + rand(i) * 0.9) + i)))
      ctx.fillStyle = '#fff'
      const r = 0.5 + rand(i + 900) * 1.1
      ctx.beginPath()
      ctx.arc(rand(i + 300) * w, rand(i + 600) * h * 0.58, r, 0, 7)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  // Күн 5:30–20:00, ай қалған уақытта доға бойымен жүреді
  const isDay = hour >= 5.5 && hour <= 20
  const p = isDay ? (hour - 5.5) / 14.5 : ((hour + 24 - 20) % 24) / 9.5
  const ox = w * (0.08 + p * 0.84)
  const oy = h * (0.66 - Math.sin(p * Math.PI) * 0.52)
  const radius = Math.min(w, h) * (isDay ? 0.052 : 0.036)
  const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius * (isDay ? 9 : 6))
  const tint = isDay ? '255 226 158' : '220 230 240'
  glow.addColorStop(0, `rgb(${tint} / ${isDay ? 0.7 : 0.3})`)
  glow.addColorStop(1, `rgb(${tint} / 0)`)
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = isDay ? '#fff3cf' : '#e9eef0'
  ctx.beginPath()
  ctx.arc(ox, oy, radius, 0, 7)
  ctx.fill()

  for (let i = 0; i < 5; i++) {
    const cx = ((rand(i + 70) * w * 1.4 + time * (5 + i * 2)) % (w * 1.4)) - w * 0.2
    const cy = h * (0.12 + rand(i + 80) * 0.24)
    ctx.fillStyle = css(mix(tone.bottom, [255, 255, 255], 0.35 * (1 - night)), 0.26)
    for (let k = 0; k < 5; k++) {
      ctx.beginPath()
      ctx.ellipse(cx + (k - 2) * h * 0.075, cy + Math.sin(k * 2 + i) * 5, h * 0.09, h * (0.018 + rand(k + i) * 0.014), 0, 0, 7)
      ctx.fill()
    }
  }

  layers.forEach((layer, index) => {
    const color = mix(tone.far, tone.near, layer.depth)
    const yAt = (x: number) => h * (layer.base - ridge((x / w) * layer.scale + (time * layer.speed) / 1600, layer.seed) * layer.height + layer.height * 0.35)
    const crest: [number, number][] = []
    for (let x = 0; x <= w + 6; x += 6) crest.push([x, yAt(x)])
    const fill = ctx.createLinearGradient(0, h * (layer.base - layer.height * 0.6), 0, h * (layer.base + 0.14))
    fill.addColorStop(0, css(color))
    fill.addColorStop(1, css(mix(color, tone.bottom, 0.28 * (1 - layer.depth))))
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.moveTo(0, h)
    crest.forEach(([x, y]) => ctx.lineTo(x, y))
    ctx.lineTo(w + 6, h)
    ctx.fill()

    if (index === 0) {
      // Қар басқан шыңдар
      const snow = h * (layer.base - layer.height * 0.2)
      ctx.fillStyle = css(mix([246, 248, 246], tone.top, night * 0.62), 0.9)
      ctx.beginPath()
      crest.forEach(([x, y], k) => (k ? ctx.lineTo(x, Math.min(y, snow)) : ctx.moveTo(x, Math.min(y, snow))))
      for (let k = crest.length - 1; k >= 0; k--) {
        const [x, y] = crest[k]
        ctx.lineTo(x, y < snow ? Math.min(snow, y + (snow - y) * (0.45 + 0.4 * noise(x / 9, 5))) : snow)
      }
      ctx.fill()
    }
    if (index === 3) [0.7, 0.785, 0.85].forEach((x, k) => yurt(ctx, w * x, yAt(w * x) + h * 0.018, h * (0.052 - k * 0.007), night, tone.near))
  })

  eagles(ctx, w, h, time, tone.near)
  grass(ctx, w, h, time, tone.near)
}

function yurt(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, night: number, shade: RGB) {
  ctx.fillStyle = css(mix([240, 236, 222], shade, 0.12 + night * 0.62))
  ctx.beginPath()
  ctx.moveTo(x - s, y)
  ctx.lineTo(x - s * 0.95, y - s * 0.62)
  ctx.quadraticCurveTo(x - s * 0.5, y - s * 1.15, x - s * 0.18, y - s * 1.22)
  ctx.lineTo(x + s * 0.18, y - s * 1.22)
  ctx.quadraticCurveTo(x + s * 0.5, y - s * 1.15, x + s * 0.95, y - s * 0.62)
  ctx.lineTo(x + s, y)
  ctx.fill()
  ctx.fillStyle = css(mix([156, 74, 48], shade, night * 0.5))
  ctx.fillRect(x - s * 0.96, y - s * 0.68, s * 1.92, s * 0.09)
  ctx.fillStyle = night > 0.2 ? `rgb(255 196 104 / ${0.5 + night * 0.5})` : css(mix([122, 62, 42], shade, 0.2))
  ctx.fillRect(x - s * 0.17, y - s * 0.55, s * 0.34, s * 0.55)
}

function eagles(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, color: RGB) {
  ctx.strokeStyle = css(color, 0.85)
  ctx.lineCap = 'round'
  for (let i = 0; i < 3; i++) {
    const a = time * (0.13 + i * 0.03) + i * 2.1
    const x = w * (0.34 + i * 0.13) + Math.cos(a) * w * 0.12
    const y = h * (0.25 + i * 0.05) + Math.sin(a) * h * 0.06
    const size = h * (0.022 - i * 0.004)
    const flap = Math.sin(time * 2.2 + i * 2) * size * 0.35
    ctx.lineWidth = Math.max(1.4, size * 0.16)
    ctx.beginPath()
    ctx.moveTo(x - size, y - size * 0.25 + flap)
    ctx.quadraticCurveTo(x - size * 0.4, y - size * 0.45, x, y)
    ctx.quadraticCurveTo(x + size * 0.4, y - size * 0.45, x + size, y - size * 0.25 + flap)
    ctx.stroke()
  }
}

function grass(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, color: RGB) {
  const count = Math.min(520, Math.round(w / 2.6))
  for (let row = 0; row < 3; row++) {
    ctx.strokeStyle = css(mix(color, [201, 230, 107], 0.2 - row * 0.09))
    ctx.lineWidth = 1.1 + row * 0.5
    ctx.beginPath()
    for (let i = 0; i < count / 2; i++) {
      const id = i + row * 1000
      const x = rand(id) * w
      const y = h * (0.93 + row * 0.035) + rand(id + 5000) * h * 0.03
      const len = h * (0.05 + rand(id + 7000) * 0.05 + row * 0.02)
      const gust = Math.sin(time * 1.25 - x / 150 + rand(id)) + 0.45 * Math.sin(time * 2.7 - x / 60)
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + gust * len * 0.08, y - len * 0.6, x + len * 0.2 + gust * len * 0.26, y - len)
    }
    ctx.stroke()
  }
}
