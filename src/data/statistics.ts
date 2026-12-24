/** Туризм көрсеткіштері. Әр топтың дереккөзі графиктің астында көрсетіледі. */
export interface Source {
  label: string
  url: string
}

export const sources = {
  entries: {
    label: 'Khabar 24, 2025 жыл қорытындысы',
    url: 'https://khabar.kz/ru/news/obshchestvo/190258-v-2025-godu-kazakhstan-posetili-15-7-mln-inostrannykh-grazhdan',
  },
  spending: { label: 'Kazakhstan Today', url: 'https://www.kt.kz/rus/state/pochti_16_mln_inostrantsev_posetili_kazahstan_za_god_1377999154.html' },
  guests: { label: 'Airpress.kz, ішкі туризмге шолу', url: 'https://airpress.kz/economics/turizm-kazahstan-vnutrennie-turisty-64/' },
  domestic: { label: 'El.kz', url: 'https://el.kz/en/how-kazakhstan-becomes-a-popular-travel-destination-in-7-years_400054073/' },
  parks: { label: 'Orda.kz', url: 'https://orda.kz/nacparki-bjut-rekordy-festivali-sobirajut-tysjachi-kak-v-kazahstane-razvivajut-turizm-417063/' },
} satisfies Record<string, Source>

/** Орналастыру орындарында қызмет көрсетілген шетелдік қонақтар, млн адам */
export const foreignGuests = [
  { year: '2023', value: 1.0 },
  { year: '2024', value: 1.29 },
  { year: '2025', value: 1.43 },
]

/** 2025 жылғы қонақтар құрамы, млн адам */
export const guestMix = [
  { name: 'Қазақстан тұрғындары', value: 8.66 },
  { name: 'Шетелдік қонақтар', value: 1.43 },
]

export const keyFigures = [
  { value: '15,7 млн', label: '2025 жылы елге келген шетел азаматы', source: sources.entries },
  { value: '11,1 млн', label: 'солардың ішінде турист ретінде келгені', source: sources.spending },
  { value: '$2,9 млрд', label: 'шетелдік туристердің елдегі шығыны', source: sources.spending },
  { value: '3,6 млн', label: '2025 жылы ұлттық парктерге барған адам', source: sources.parks },
]
