import type { Destination } from '../data/destinations.ts'

export interface Weather {
  temperature: number
  /** Желдің жылдамдығы, м/с */
  wind: number
  humidity: number
  code: number
  days: { date: string; min: number; max: number; code: number }[]
  isDemo: boolean
}

interface OpenMeteoResponse {
  current: { temperature_2m: number; wind_speed_10m: number; relative_humidity_2m: number; weather_code: number }
  daily: { time: string[]; temperature_2m_min: number[]; temperature_2m_max: number[]; weather_code: number[] }
}

/** Open-Meteo: ашық API, кілт қажет емес. */
export async function fetchWeather(place: Destination, signal?: AbortSignal): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(place.coords[0]),
    longitude: String(place.coords[1]),
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    wind_speed_unit: 'ms',
    timezone: 'auto',
    forecast_days: '5',
  })
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal })
  if (!response.ok) throw new Error(`Open-Meteo ${response.status}`)
  const data = (await response.json()) as OpenMeteoResponse
  return {
    temperature: Math.round(data.current.temperature_2m),
    wind: Math.round(data.current.wind_speed_10m),
    humidity: Math.round(data.current.relative_humidity_2m),
    code: data.current.weather_code,
    days: data.daily.time.map((date, i) => ({
      date,
      min: Math.round(data.daily.temperature_2m_min[i]),
      max: Math.round(data.daily.temperature_2m_max[i]),
      code: data.daily.weather_code[i],
    })),
    isDemo: false,
  }
}

/** Желі жоқ кезде көрсетілетін үлгі. Интерфейс оны әрдайым «демо» деп белгілейді. */
export function demoWeather(place: Destination): Weather {
  const month = new Date().getMonth()
  const seasonal = -Math.cos(((month - 0.5) / 12) * 2 * Math.PI) // −1 қаңтар, +1 шілде
  const base = Math.round(12 + seasonal * 15 - place.elevation / 260 - (place.coords[0] - 43) * 0.7)
  const cold = base < 1
  const codes = cold ? [3, 71, 2, 0, 1] : [1, 0, 2, 61, 1]
  return {
    temperature: base,
    wind: 3 + (place.slug.length % 5),
    humidity: 45 + (place.slug.length % 4) * 6,
    code: codes[0],
    days: codes.map((code, i) => {
      const date = new Date()
      date.setDate(date.getDate() + i)
      const shift = [0, 2, -1, 1, 3][i]
      return { date: date.toISOString().slice(0, 10), min: base - 5 + shift, max: base + 4 + shift, code }
    }),
    isDemo: true,
  }
}

export type Sky = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm'

export function describeSky(code: number): { sky: Sky; label: string } {
  if (code === 0) return { sky: 'clear', label: 'Ашық' }
  if (code <= 2) return { sky: 'clear', label: 'Аздап бұлтты' }
  if (code === 3) return { sky: 'cloudy', label: 'Бұлтты' }
  if (code <= 48) return { sky: 'fog', label: 'Тұман' }
  if (code >= 95) return { sky: 'storm', label: 'Найзағай' }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { sky: 'snow', label: 'Қар' }
  return { sky: 'rain', label: 'Жаңбыр' }
}

export function weatherAdvice(w: Weather): string[] {
  const advice: string[] = []
  const { sky } = describeSky(w.code)
  if (w.temperature <= -10) advice.push('Қатты аяз: термокиім, қалың қолғап пен термос алыңыз.')
  else if (w.temperature <= 5) advice.push('Салқын: қабаттап киініп, жылы күртеше алыңыз.')
  else if (w.temperature >= 30) advice.push('Ыстық: бас киім киіп, адамға кемі 2 литр су алыңыз.')
  else advice.push('Жаяу серуенге қолайлы температура.')
  if (w.wind >= 10) advice.push('Жел күшті: асулар мен каньон жиегінен аулақ жүріңіз.')
  if (sky === 'rain') advice.push('Жаңбырлық алыңыз, топырақ жолдар тайғақ болады.')
  if (sky === 'snow') advice.push('Жолдың ашық екенін шығар алдында тексеріңіз.')
  if (sky === 'storm') advice.push('Найзағай кезінде тауға шықпаңыз.')
  if (sky === 'fog') advice.push('Көріну нашар: соқпақтан ауытқымаңыз.')
  if (sky === 'clear' && w.temperature > -10) advice.push('Күн ашық: күннен қорғайтын крем жағыңыз.')
  return advice
}
