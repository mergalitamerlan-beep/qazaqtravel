import { categoryLabels, destinations, paceLabels, seasonLabels, type Category, type Destination, type Pace, type Season } from '../data/destinations.ts'

export interface Preferences {
  interests: Category[]
  season: Season
  days: number
  pace: Pace
}

export interface Recommendation {
  destination: Destination
  /** 0–100 */
  score: number
  matched: string[]
  caution?: string
}

const weights = { interests: 45, season: 30, days: 15, pace: 10 }
const paceOrder: Pace[] = ['easy', 'moderate', 'active']

/** Саяхатшының қалауын салмақталған ұпаймен бағалайды: ережесі ашық әрі түсіндірілетін. */
export function recommend(prefs: Preferences): Recommendation[] {
  return destinations
    .map((destination) => {
      const matched: string[] = []
      let score = 0

      const common = prefs.interests.filter((c) => destination.categories.includes(c))
      if (common.length > 0) {
        score += weights.interests * (common.length / prefs.interests.length)
        matched.push(common.map((c) => categoryLabels[c]).join(', '))
      }

      const inSeason = destination.seasons.includes(prefs.season)
      if (inSeason) {
        score += weights.season
        matched.push(`${seasonLabels[prefs.season]} — қолайлы маусым`)
      }

      const enoughDays = prefs.days >= destination.minDays
      if (enoughDays) {
        score += weights.days
        matched.push(`${prefs.days} күн жеткілікті`)
      }

      const gap = Math.abs(paceOrder.indexOf(prefs.pace) - paceOrder.indexOf(destination.pace))
      score += weights.pace * (1 - gap / 2)
      if (gap === 0) matched.push(`${paceLabels[prefs.pace]} қарқын`)

      const caution = !inSeason
        ? `Ең жақсы уақыты: ${destination.seasonLabel.toLowerCase()}.`
        : !enoughDays
          ? `Кемінде ${destination.minDays} күн қажет.`
          : undefined

      return { destination, score: Math.round(score), matched, caution }
    })
    .sort((a, b) => b.score - a.score)
}

const seasonAdvice: Record<Season, string> = {
  spring: 'Көктемде тауда қар ериді, жол батпақ болуы мүмкін: су өткізбейтін аяқ киім алыңыз.',
  summer: 'Жазда шөлейтте күн қатты ысиды: жорықты таңға жоспарлап, адамға кемі 2 литр су алыңыз.',
  autumn: 'Күзде түнгі ауа тез салқындайды: қабаттап киініп, қонақүйдің жұмыс кестесін тексеріңіз.',
  winter: 'Қыста күн қысқа: көліктің қысқы дөңгелегін, жолдың ашықтығын алдын ала тексеріңіз.',
}

export function travelAdvice(prefs: Preferences, best: Destination): string[] {
  return [
    seasonAdvice[prefs.season],
    prefs.days <= 2
      ? `Уақыт аз болғандықтан бір бағытқа тоқталыңыз: ${best.name} (${best.gateway} қаласынан ${best.distance}).`
      : `${prefs.days} күнде ${best.name} бағытына көрші орындарды қосуға болады.`,
    best.tips[0],
  ]
}
