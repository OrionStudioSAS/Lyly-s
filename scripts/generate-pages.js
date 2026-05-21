// After vite build: generates static index.html per route with SEO meta tags
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const DIST = resolve(ROOT, 'dist')

const SITE_URL = process.env.VITE_SITE_URL || 'https://lylysgoodconcept.fr'

const pages = [
  {
    path:        '/',
    title:       "Lyly's – Manger bien sans se prendre la tête",
    description: "Lyly's, c'est une cuisine faite maison livrée fraîche : petits-déjeuners, brunchs, lunchs et desserts préparés avec des produits du marché.",
    h1:          "Manger bien sans se prendre la tête",
    noscript:    "Lyly's – Cuisine faite maison, livrée fraîche. Petits-déjeuners, brunchs, lunchs, desserts.",
  },
  {
    path:        '/nos-produits',
    title:       "Nos produits – Lyly's",
    description: "Découvrez toute la gamme Lyly's : petit-déjeuners, viennoiseries, sandwichs, plats et desserts préparés maison avec des produits frais du marché.",
    h1:          "Nos produits",
    noscript:    "Découvrez toute la gamme Lyly's – petits-déjeuners, viennoiseries, sandwichs, plats et desserts.",
  },
]

const base = readFileSync(resolve(DIST, 'index.html'), 'utf-8')

for (const page of pages) {
  const canonical = `${SITE_URL}${page.path}`

  const html = base
    .replace(/<title>.*?<\/title>/s,
      `<title>${page.title}</title>`)
    .replace('</head>',
      `  <meta name="description" content="${page.description}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${page.title}" />
  <meta property="og:description" content="${page.description}" />
  <meta property="og:url" content="${canonical}" />
</head>`)
    .replace('<div id="root"></div>',
      `<div id="root"></div>
    <noscript>
      <h1>${page.h1}</h1>
      <p>${page.noscript}</p>
    </noscript>`)

  if (page.path === '/') {
    writeFileSync(resolve(DIST, 'index.html'), html)
    console.log(`[generate-pages] / → dist/index.html ✓`)
  } else {
    const dir = resolve(DIST, page.path.replace(/^\//, ''))
    mkdirSync(dir, { recursive: true })
    writeFileSync(resolve(dir, 'index.html'), html)
    console.log(`[generate-pages] ${page.path} → dist${page.path}/index.html ✓`)
  }
}
