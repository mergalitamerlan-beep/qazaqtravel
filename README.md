# QazaqTravel

**Қазақстан туризмі — виртуалды гид.** АКТ пәні бойынша емтихан жобасы, Нархоз университеті.

Бағыттар каталогы, AI көмекші, ауа райы, интерактивті карта, кесте, графиктер және «Тірі дала» анимациясы бар көпбетті веб-сайт.

## Іске қосу

[Node.js](https://nodejs.org) 20 немесе одан жаңа нұсқасы керек.

```bash
npm install
npm run dev
```

Браузерде <http://localhost:5173> мекенжайын ашыңыз. Бұл команда сайтты да, AI серверін де қатар қосады.

Дайын нұсқасын жинап, бір порттан тарату:

```bash
npm run build
npm start          # http://localhost:8787
```

## Интернеттегі нұсқасы

<https://mergalitamerlan-beep.github.io/qazaqtravel/> (GitHub Pages, AI гид демо режимде).

`npm run build:pages` командасы `dist-pages` папкасын жинайды, оның мазмұны `gh-pages` тармағында тұрады.

## Өз мәліметіңізді енгізу

`src/config/site.ts` файлындағы `names` және `specialty` мәндерін өзгертіңіз. Олар барлық беттің footer-інде шығады.

## Нақты AI-ды қосу (міндетті емес)

Кілтсіз сайт **демо режимде** жұмыс істейді: жауаптар дайын білім қорынан құрастырылады және интерфейсте «Демо режим» деп көрсетіледі.

```bash
cp .env.example .env
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

- Кілтпен: `.env` файлында `ANTHROPIC_API_KEY` мәнін толтырыңыз.
- `ant auth login` арқылы кірсеңіз: `.env` файлына `ANTHROPIC_PROFILE=default` жолын қосыңыз.

Содан кейін `npm run dev` командасын қайта қосыңыз.

Кілт қалай қорғалған:

```
Браузер ──POST /api/chat──▶ server/index.ts ──кілтпен──▶ Claude API
          (кілт жоқ)        (.env, тек серверде)
```

- Кілт тек серверде оқылады, `.env` git-ке қосылмайды.
- Сервер хабарды тексереді, ұзындығын және бір IP-ден келетін сұрау санын (минутына 20) шектейді.
- AI қатесі болса, чат демо жауапқа ауысып, пайдаланушыға себебін айтады.

## Беттер

| Мекенжай | Мазмұны |
| --- | --- |
| `/` | Hero, танымал бағыттар, биіктік профилі, маршруттар, артықшылықтар |
| `/destinations` | 8 бағыт, 4 сүзгі, фотогалерея |
| `/destinations/:slug` | Бағыттың толық беті, ауа райы, ұқсас орындар |
| `/about` | Мақсаты, статистика, графиктер, маусым күнтізбесі |
| `/smart-travel` | AI Travel Agent, карта, ауа райы, кесте, анимация |
| `/guide` | QazaqTravel AI Assistant |
| `/video` | Жанна мен Тамерланның диалогы: видео және басылатын мәтіні |

## Құрылымы

```
server/              Express: /api/status, /api/chat, шектеу, AI нұсқаулығы
src/
  config/            автор мен мәзір
  data/              бағыттар, маршруттар, статистика, сурет авторлары
  lib/               ұсыныс алгоритмі, ауа райы, демо көмекші, чат API
  context/           ортақ чат күйі
  components/        layout, ui, home, destinations, smart, about, chat, media
  pages/             беттер
public/images        суреттер (WebP, екі өлшемде)
public/audio         фондық музыка
public/video         диалог видеосы (1080p және телефонға 720p)
scripts/             музыканы синтездейтін скрипт
```

## Технологиялар

React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, Recharts, React Leaflet, Lucide, Express, Anthropic SDK.

## Дереккөздер

- **Ауа райы:** [Open-Meteo](https://open-meteo.com), кілтсіз. Байланыс болмаса, «Демо деректер» белгісі шығады.
- **Карта:** © [OpenStreetMap](https://www.openstreetmap.org/copyright), шекара — [Natural Earth](https://www.naturalearthdata.com).
- **Статистика:** `src/data/statistics.ts`, сілтемелері графиктердің астында. Сандар БАҚ жарияланымдарынан алынған.
- **Фотолар:** Wikimedia Commons. Авторы, лицензиясы мен сілтемесі `src/data/photo-credits.json` файлында және галереяда.
- **AI суреттер:** Canva арқылы жасалған, галереяда «AI сурет» деп белгіленген.
- **Музыка:** `scripts/generate_music.py` арқылы синтезделген авторлық әуен.
- **Қаріп:** Onest және DM Sans. DM Sans-та кириллица жоқ, сондықтан қазақша мәтін Onest-пен терілген.
