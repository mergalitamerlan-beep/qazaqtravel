// GitHub Pages-ке арналған: әр маршрутқа HTML файлын жасайды,
// сонда тікелей сілтемелер де, бетті жаңарту да жұмыс істейді.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const out = 'dist-pages'
const slugs = [...readFileSync('src/data/destinations.ts', 'utf8').matchAll(/slug: '([a-z-]+)'/g)].map((m) => m[1])
const routes = ['destinations', 'about', 'smart-travel', 'guide', 'video', ...slugs.map((s) => `destinations/${s}`), '404']

mkdirSync(`${out}/destinations`, { recursive: true })
for (const route of routes) copyFileSync(`${out}/index.html`, `${out}/${route}.html`)
writeFileSync(`${out}/.nojekyll`, '')
console.log(`${routes.length} бет дайын`)
