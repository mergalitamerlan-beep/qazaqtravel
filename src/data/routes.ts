export interface TravelRoute {
  id: string
  name: string
  start: string
  days: number
  season: string
  summary: string
  stops: { day: string; slug: string; text: string }[]
}

export const routes: TravelRoute[] = [
  {
    id: 'zhetysu',
    name: 'Жетісу шеңбері',
    start: 'Алматы',
    days: 5,
    season: 'Мамыр – маусым, қыркүйек',
    summary: 'Бір сапарда құм, каньон және тау көлдері: Қазақстанмен алғаш танысуға ең тиімді маршрут.',
    stops: [
      { day: '1–2-күн', slug: 'altyn-emel', text: 'Айғайқұм мен Ақтау таулары' },
      { day: '3-күн', slug: 'charyn', text: 'Қамалдар аңғары, күн батуы' },
      { day: '4–5-күн', slug: 'kolsai', text: 'Төменгі және ортаңғы көлдер' },
    ],
  },
  {
    id: 'almaty-weekend',
    name: 'Алматыдағы демалыс',
    start: 'Алматы',
    days: 2,
    season: 'Жыл бойы',
    summary: 'Қаладан алыстамай тауға шығу: мұз айдыны, аспалы жол және асу панорамасы.',
    stops: [
      { day: '1-күн', slug: 'medeu', text: 'Мұз айдыны мен сел бөгеті' },
      { day: '2-күн', slug: 'shymbulak', text: 'Талғар асуына дейін көтерілу' },
    ],
  },
  {
    id: 'mangystau',
    name: 'Маңғыстау экспедициясы',
    start: 'Ақтау',
    days: 3,
    season: 'Сәуір – мамыр, қыркүйек – қазан',
    summary: 'Ежелгі мұхит түбімен 4×4 көліктегі сапар, шатырда түнеу.',
    stops: [{ day: '1–3-күн', slug: 'bozzhyra', text: 'Азу тістері мен Үстірт жиегі' }],
  },
  {
    id: 'silk-road',
    name: 'Жібек жолының ізімен',
    start: 'Шымкент',
    days: 2,
    season: 'Наурыз – мамыр, қыркүйек – қараша',
    summary: 'Ясауи кесенесі, Арыстан баб және Отырар қалашығы.',
    stops: [{ day: '1–2-күн', slug: 'turkistan', text: 'Кесене кешені мен Отырар' }],
  },
  {
    id: 'north',
    name: 'Көкше ауасы',
    start: 'Астана',
    days: 2,
    season: 'Маусым – тамыз, желтоқсан – ақпан',
    summary: 'Астанадан демалысқа: қарағай орманы, көл жағасы және аңызды жартастар.',
    stops: [{ day: '1–2-күн', slug: 'burabay', text: 'Оқжетпес, Жұмбақтас, Бөлектау' }],
  },
]
