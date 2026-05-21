// Generates public/sitemap.xml before vite build
import { writeFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

const SITE_URL = process.env.VITE_SITE_URL || 'https://lylysgoodconcept.fr'

const routes = [
  { path: '/',             priority: '1.0', changefreq: 'weekly' },
  { path: '/nos-produits', priority: '0.8', changefreq: 'weekly' },
]

const today = new Date().toISOString().split('T')[0]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`

writeFileSync(resolve(ROOT, 'public/sitemap.xml'), xml)
console.log('[generate-seo] sitemap.xml written ✓')
