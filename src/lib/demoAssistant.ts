import { destinations, seasonLabels, type Category, type Destination, type Season } from '../data/destinations.ts'
import { routes, type TravelRoute } from '../data/routes.ts'

/**
 * AI кілті жоқ кезде жұмыс істейтін жергілікті көмекші.
 * Сұрақтағы кілт сөздерді (қазақша, орысша, ағылшынша) танып,
 * жауапты сайттың өз дерекқорынан құрастырады.
 */

const aliases: Record<string, string[]> = {
  kolsai: ['көлсай', 'колсай', 'кольсай', 'kolsai', 'kolsay', 'қайыңды', 'каинды', 'kaindy'],
  charyn: ['шарын', 'чарын', 'charyn', 'каньон', 'canyon'],
  burabay: ['бурабай', 'бурабая', 'burabay', 'borovoe', 'боровое', 'боровом', 'оқжетпес', 'көкшетау'],
  bozzhyra: ['бозжыра', 'бозжира', 'босжира', 'bozzhyra', 'bozjyra', 'маңғыстау', 'мангыстау', 'мангистау', 'үстірт', 'ақтау қала', 'актау'],
  'altyn-emel': ['алтын-емел', 'алтын емел', 'алтын-эмел', 'алтын эмел', 'altyn', 'айғайқұм', 'поющий', 'бархан'],
  medeu: ['медеу', 'medeu', 'medeo', 'мұз айдын', 'каток'],
  shymbulak: ['шымбұлақ', 'шымбулак', 'чимбулак', 'shymbulak', 'шаңғы', 'лыж', 'сноуборд', 'ski'],
  turkistan: ['түркістан', 'туркестан', 'turkistan', 'turkestan', 'ясауи', 'ясави', 'яссауи', 'кесене', 'мавзоле', 'отырар'],
}

const categoryWords: Record<Category, string[]> = {
  lakes: ['көл', 'озер', 'озёр', 'lake'],
  mountains: ['тау', 'гор', 'mountain', 'шың'],
  history: ['тарих', 'истор', 'histor', 'мәдени мұра', 'ежелгі', 'юнеско', 'unesco'],
  nature: ['табиғат', 'природ', 'nature', 'шөл', 'пустын', 'дала', 'степ'],
}

const seasonWords: Record<Season, string[]> = {
  spring: ['көктем', 'весн', 'spring', 'сәуір', 'мамыр', 'наурыз айы'],
  summer: ['жазда', 'жазғы', 'жаз ', 'летом', 'лето', 'summer', 'маусымда', 'шілде', 'тамыз'],
  autumn: ['күзде', 'күзгі', 'күз ', 'осен', 'autumn', 'қыркүйек', 'қазан айы'],
  winter: ['қыста', 'қысқы', 'қыс ', 'зимой', 'зима', 'зимн', 'winter', 'желтоқсан', 'қаңтар', 'ақпан'],
}

interface Topic {
  id?: 'pack' | 'transport'
  words: string[]
  answer: string
}

const topics: Topic[] = [
  {
    words: ['виза', 'visa', 'құжат', 'документ', 'паспорт'],
    answer:
      'Визалық тәртіп азаматтығыңызға байланысты. Көптеген елдің азаматтары Қазақстанға қысқа мерзімге визасыз кіре алады, бірақ мерзімі әртүрлі әрі өзгеріп тұрады.\n\nСапар алдында **gov.kz** сайтынан немесе Қазақстан елшілігінен нақты ережені тексеріңіз. Паспортыңыздың жарамдылық мерзіміне де назар аударыңыз.',
  },
  {
    words: ['ақша', 'бюджет', 'баға', 'қанша тұрады', 'сколько стоит', 'деньг', 'цен', 'budget', 'price', 'теңге', 'валют'],
    answer:
      'Ұлттық валюта — **теңге (₸)**. Қалаларда карта барлық жерде дерлік өтеді, ал ауылдар мен ұлттық парктерде қолма-қол ақша керек.\n\nБюджетті үш бөлікке бөліп жоспарлаңыз:\n- **Жол:** шалғай бағыттарда ең үлкен шығын, топпен бөліссеңіз арзандайды\n- **Тұрғын үй:** ауылдағы қонақүй қаладағыдан арзан\n- **Парк ақысы мен гид:** бағасын барар алдында парктің өзінен нақтылаңыз',
  },
  {
    id: 'pack',
    words: ['не алу', 'не алып', 'киім', 'что взять', 'одежд', 'заттар', 'pack', 'снаряж'],
    answer:
      'Негізгі тізім:\n- Қабатталған киім және жел өткізбейтін күртеше\n- Табаны берік, үйренген аяқ киім\n- Бас киім, күннен қорғайтын крем мен көзілдірік\n- Адамға күніне кемі 2 литр су\n- Дәрі қобдишасы, пауэрбанк, қолшам\n- Офлайн карта: тау мен далада байланыс үзіледі',
  },
  {
    words: ['тамақ', 'ас ', 'ет ', 'кухн', 'еда', 'food', 'бешбармақ', 'қымыз', 'поесть', 'ұлттық тағам'],
    answer:
      'Міндетті түрде дәмін татыңыз:\n- **Ет (бешбармақ)** — қолмен жайылған қамыр мен қой немесе жылқы еті\n- **Қуырдақ** — картоппен бірге қуырылған бауыр мен ет\n- **Бауырсақ** — дастарқанның сәні\n- **Қымыз бен шұбат** — бие және түйе сүтінен ашытылған сусын\n\nМаңғыстауда балық пен түйе етінен жасалған тағамдарды сұраңыз.',
  },
  {
    words: ['қауіпсіз', 'безопас', 'safe', 'төтенше', '112'],
    answer:
      'Қазақстанда саяхаттау жалпы алғанда тыныш, басты қауіп — табиғаттың өзі.\n- Бірыңғай құтқару нөмірі: **112**\n- Тауға шықсаңыз, маршрутыңызды жақындарыңызға айтып кетіңіз\n- Маңғыстау мен Алтын-Емелге жалғыз көлікпен шықпаңыз\n- Тауда ауа райы сағат сайын өзгереді, түстен кейін төмен түсуге тырысыңыз',
  },
  {
    id: 'transport',
    words: ['көлік', 'жету', 'жетем', 'қалай бар', 'как попасть', 'транспорт', 'добрать', 'доехать', 'пойыз', 'поезд', 'ұшақ', 'transport'],
    answer:
      'Елдің ара қашықтығы үлкен, сондықтан тасымалды дұрыс таңдаңыз:\n- **Ұшақ:** Алматы, Астана, Ақтау, Шымкент және Түркістан арасында ең жылдам\n- **Пойыз:** Астана – Бурабай, Алматы – Түркістан бағыттарына ыңғайлы\n- **Жалға алынған көлік:** Көлсай мен Шарынға қолайлы\n- **4×4 және гид:** Бозжыраға міндетті',
  },
  {
    words: ['дәстүр', 'мәдениет', 'салт', 'традиц', 'культур', 'culture', 'наурыз', 'домбыра', 'киіз үй', 'юрт'],
    answer:
      'Қазақ мәдениетінің өзегі — **қонақжайлық**. Үйге кірген адамға алдымен шай ұсынылады, одан бас тартпаған жөн.\n\n- **Наурыз (21–23 наурыз):** көшеде киіз үйлер тігіліп, наурыз көже таратылады\n- **Киіз үй** мен **домбыра күйі** ЮНЕСКО-ның материалдық емес мұра тізіміне енген\n- **Көкпар мен бәйге:** ұлттық ат спорты ойындары',
  },
  {
    words: ['тіл', 'язык', 'language', 'сөйлес'],
    answer:
      'Мемлекеттік тіл — қазақ тілі, орыс тілі де кең қолданылады. Ірі қалаларда ағылшынша сөйлесуге болады.\n\nПайдалы сөздер: **Сәлеметсіз бе** (здравствуйте), **Рақмет** (спасибо), **Қанша тұрады?** (сколько стоит?).',
  },
  {
    words: ['астана', 'алматы', 'қалалар', 'города', 'cities', 'столиц', 'елорда'],
    answer:
      'Саяхатты бастауға ыңғайлы қалалар:\n- **Алматы:** Медеу, Шымбұлақ, Шарын, Көлсай, Алтын-Емел\n- **Астана:** елорда, Бурабайға ≈ 250 км\n- **Ақтау:** Каспий жағалауы, Бозжыраға ≈ 300 км\n- **Шымкент:** Түркістан мен Отырарға жақын\n\nҚай қаладан шығасыз?',
  },
  {
    words: ['қазақстан туралы', 'о казахстане', 'about kazakhstan', 'халқы', 'населени', 'ауданы', 'площадь'],
    answer:
      'Қазақстан — аумағы бойынша әлемдегі **тоғызыншы ел** (≈ 2,72 млн км²) және мұхитқа шыға алмайтын ең үлкен мемлекет. Елорда — Астана, ең үлкен қала — Алматы.\n\nТабиғаты өте әркелкі: батыста Каспий ойпаты теңіз деңгейінен төмен жатса, оңтүстік-шығыста Хан Тәңірі шыңы 7 000 метрге жуық көтеріледі.',
  },
]

const has = (text: string, words: string[]) => words.some((w) => text.includes(w))
const firstKey = <K extends string>(text: string, map: Record<K, string[]>) =>
  (Object.keys(map) as K[]).find((k) => has(text, map[k]))

const topicOf = (id: Topic['id']) => topics.find((t) => t.id === id)!
const topicWords = (id: Topic['id']) => topicOf(id).words
const topicAnswer = (id: Topic['id']) => topicOf(id).answer

function directions(d: Destination): string {
  return `**${d.name}** бағытына ${d.gateway} қаласынан шығасыз, арасы ${d.distance}.\n\n${d.tips.map((t) => `- ${t}`).join('\n')}\n\nЕң жақсы уақыты: ${d.seasonLabel}. Сапарға ${d.days} бөліңіз.`
}

function aboutPlace(d: Destination): string {
  return [
    `**${d.name}** (${d.region})`,
    d.description[0],
    `- **Ең жақсы уақыты:** ${d.seasonLabel}\n- **Қанша күн:** ${d.days}\n- **Жол:** ${d.gateway} қаласынан ${d.distance}\n- **Көретін орындар:** ${d.highlights.join(', ')}`,
    `Кеңес: ${d.tips[0]}`,
  ].join('\n\n')
}

function listPlaces(title: string, list: Destination[]): string {
  return `${title}\n\n${list.map((d) => `- **${d.name}:** ${d.summary} (${d.seasonLabel})`).join('\n')}\n\nҚайсысы туралы толығырақ айтайын?`
}

function planRoute(text: string): string {
  const days = Number(text.match(/(\d+)\s*-?\s*(күн|дн|ден|day)/)?.[1] ?? 0) || (has(text, ['апта', 'недел', 'week']) ? 7 : 0)
  const season = firstKey(text, seasonWords)
  const category = firstKey(text, categoryWords)
  const placesOf = (r: TravelRoute) => destinations.filter((d) => r.stops.some((s) => s.slug === d.slug))

  // Күн саны мен маусым — қатаң шарт, қызығушылық — басымдық.
  const pool = routes
    .filter((r) => (!days || r.days <= days) && (!season || placesOf(r).every((d) => d.seasons.includes(season))))
    .sort((a, b) => {
      const fit = (r: TravelRoute) => (category ? placesOf(r).filter((d) => d.categories.includes(category)).length / r.stops.length : 0)
      return fit(b) - fit(a) || (days ? b.days - a.days : 0)
    })
  const route = pool[0]
  if (!route) {
    const day = destinations.filter((d) => d.minDays <= (days || 1) && (!season || d.seasons.includes(season)))
    return listPlaces(days ? `${days} күнге мына бағыттар сыяды:` : 'Мына бағыттарды ұсынамын:', day)
  }
  const stops = route.stops
    .map((s) => `- **${s.day}:** ${destinations.find((d) => d.slug === s.slug)?.name}. ${s.text}`)
    .join('\n')
  const others = pool.slice(1).map((r) => `${r.name} (${r.days} күн)`)
  return `**${route.name}** маршрутын ұсынамын: ${route.days} күн, бастау нүктесі — ${route.start}.\n\n${stops}\n\nМаусымы: ${route.season}.${others.length ? ` Басқа нұсқалар: ${others.join(', ')}.` : ''}`
}

export function demoReply(question: string): string {
  const text = ` ${question.toLowerCase().replace(/[?!.,;:«»"]/g, ' ')} `

  const wantsRoute = has(text, ['маршрут', 'route', 'жоспар', 'план', 'күндік', 'күнге', 'дня', 'дней', 'itinerary'])
  const slug = firstKey(text, aliases)
  const place = destinations.find((d) => d.slug === slug)
  if (place && !wantsRoute) {
    if (has(text, topicWords('pack'))) return `**${place.name}** сапарына арналған кеңес:\n\n${place.tips.map((t) => `- ${t}`).join('\n')}\n\n${topicAnswer('pack')}`
    if (has(text, topicWords('transport'))) return directions(place)
    return aboutPlace(place)
  }
  if (wantsRoute) return planRoute(text)

  const topic = topics.slice(0, -2).find((t) => has(text, t.words))
  if (topic) return topic.answer

  const season = firstKey(text, seasonWords)
  const category = firstKey(text, categoryWords)
  if (season || category) {
    const list = destinations.filter(
      (d) => (!season || d.seasons.includes(season)) && (!category || d.categories.includes(category)),
    )
    if (list.length > 0) {
      return listPlaces(season ? `${seasonLabels[season]} мезгіліне лайық бағыттар:` : 'Осы қызығушылыққа сай бағыттар:', list)
    }
  }

  const general = topics.slice(-2).find((t) => has(text, t.words))
  if (general) return general.answer

  if (has(text, ['ауа рай', 'погод', 'weather'])) {
    return 'Нақты уақыттағы ауа райын **Smart Travel** бетіндегі виджеттен көре аласыз: сегіз бағыттың температурасы, желі және бес күндік болжамы сонда.'
  }
  if (has(text, ['рахмет', 'рақмет', 'спасибо', 'thank'])) return 'Оқасы жоқ! Сапарыңыз сәтті болсын. Тағы сұрағыңыз болса, жазыңыз.'
  if (has(text, ['қайда', 'ұсын', 'кеңес', 'куда', 'посовет', 'recommend', 'where'])) {
    return listPlaces('Алғашқы сапарға мына үш бағытты ұсынамын:', destinations.filter((d) => ['kolsai', 'charyn', 'turkistan'].includes(d.slug)))
  }
  if (has(text, ['сәлем', 'салам', 'салем', 'привет', 'здравствуй', 'hello', ' hi '])) {
    return 'Сәлеметсіз бе! Мен QazaqTravel көмекшісімін. Қай маусымда, неше күнге шыққыңыз келеді? Мысалы: «Күзде 5 күнге маршрут құрып бер».'
  }
  return 'Бұл сұраққа демо режимде дайын жауабым жоқ. Мына тақырыптар бойынша көмектесе аламын:\n- Сегіз бағыттың кез келгені: Көлсай, Шарын, Бурабай, Бозжыра, Алтын-Емел, Медеу, Шымбұлақ, Түркістан\n- Маршрут: «5 күнге маршрут»\n- Маусым: «Қыста қайда барамын?»\n- Виза, бюджет, көлік, тағам, қауіпсіздік'
}
