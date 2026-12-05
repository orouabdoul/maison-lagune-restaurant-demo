import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { site } from './src/config/site.ts'
import { pick } from './src/lib/text.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Génère titre, méta SEO, Open Graph et données structurées Restaurant à partir de config/site.ts */
function seoFromConfig(): Plugin {
  const tagline = pick(site.tagline, site.defaultLang)
  const description = pick(site.description, site.defaultLang)
  const title = `${site.name} — ${tagline} à ${site.contact.address.city}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    description,
    ...(site.url ? { url: site.url, image: `${site.url}/images/hero.webp`, hasMenu: `${site.url}/#carte` } : {}),
    telephone: site.contact.phone,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    priceRange: site.priceRange,
    servesCuisine: site.cuisine,
    acceptsReservations: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.contact.address.street}, ${site.contact.address.district}`,
      addressLocality: site.contact.address.city,
      addressCountry: pick(site.contact.address.country, 'fr'),
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.contact.geo.lat, longitude: site.contact.geo.lng },
    openingHoursSpecification: site.hours.flatMap((d) =>
      d.services.map((s) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayNames[d.day], opens: s.open, closes: s.close })),
    ),
    sameAs: site.socials.map((s) => s.url).filter((u) => !/^https:\/\/www\.[a-z]+\.com\/$/.test(u)),
  }

  const head = `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="theme-color" content="${site.theme.colors.ink}" />
    ${site.hero.slides[0] ? `<link rel="preload" as="image" href="${esc(site.hero.slides[0].src)}" fetchpriority="high" />` : ''}
    ${site.url ? `<link rel="canonical" href="${esc(site.url)}/" />` : ''}
    <meta property="og:type" content="restaurant" />
    <meta property="og:site_name" content="${esc(site.name)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    ${site.url ? `<meta property="og:image" content="${esc(site.url)}/images/hero.webp" />` : ''}
    <meta property="og:locale" content="${site.defaultLang === 'en' ? 'en_GB' : 'fr_FR'}" />
    <meta name="twitter:card" content="summary_large_image" />
    ${
      site.demo.enabled
        ? '<meta name="robots" content="noindex, nofollow" />'
        : `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`
    }`

  return {
    name: 'seo-from-config',
    transformIndexHtml: (html) => html.replace('<!--SEO-->', head).replace('%LANG%', site.defaultLang),
  }
}

export default defineConfig({
  // Chemins relatifs : le site fonctionne à la racine d'un domaine comme dans un sous-dossier
  base: './',
  plugins: [react(), tailwindcss(), seoFromConfig()],
})
