# Maison Lagune — Premium restaurant website template

🇫🇷 [Version française complète](README.fr.md)

A complete restaurant website built to be resold and customised for each venue (restaurant, hotel restaurant, lounge, fine-dining café). Everything a restaurant needs, without a backend.

**Live demo:** [maison-lagune-cotonou.netlify.app](https://maison-lagune-cotonou.netlify.app/) *(fictional restaurant)*

<p align="center">
  <a href="https://maison-lagune-cotonou.netlify.app/"><img src="https://amadouissiaka.vercel.app/screens/content/maison-lagune-1.jpg" width="720" alt="Maison Lagune home page" /></a>
</p>

## Features

- **French and English** with a FR / EN switch (language from `?lang=en`, saved choice, phone language or default)
- **Table booking** with validation: closed days are refused and only real opening slots are offered, in the restaurant's time zone. Sent through WhatsApp or e-mail, or to any endpoint (Formspree, Make, Zapier, your API)
- **Pre-orders**: customers add dishes, choose dine-in or takeaway and a time slot, then send the order with its total on WhatsApp
- **Menu** with categories, prices, photos and badges; signature dishes highlighted automatically
- **Live opening hours** (open / closed now) and a Google Maps location card with directions
- **Google reviews**: rating block, "leave a review" button and a printable A5 QR poster (`?print=avis`). Optional live rating through the Places API, called once per visit
- **Cinematic hero slideshow** (Ken Burns effect) with pause button; respects "reduce motion"
- **SEO**: Open Graph tags and schema.org `Restaurant` structured data generated from the config
- **Accessibility**: skip link, keyboard navigation, ARIA, AA contrast, visible focus, lazy-loaded images

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (Framer Motion) · Lucide Icons

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in /dist
```

`dist/` deploys as-is on any static host (Netlify, Vercel, Cloudflare Pages…).

## Customise for a new restaurant

No component to edit: all the content lives in four files.

| File | Content |
| --- | --- |
| `src/config/site.ts` | Name, colours, contact, WhatsApp, address, GPS, opening hours, socials, booking and pre-order settings, SEO |
| `src/content/menu.ts` | Categories, dishes, descriptions, prices, photos, badges |
| `src/content/story.ts` | Story, chef, philosophy |
| `src/content/experience.ts` | Experiences, gallery, testimonials |

Every text is written `{ fr: '…', en: '…' }`.

## Demo mode

`demo: { enabled: true }` in `site.ts` shows a "demo · fictional restaurant" banner, sets the page to `noindex` and turns off the `Restaurant` structured data. Set it to `false` for a real client.

## Photo credits

Demo photos come from [Unsplash](https://unsplash.com) (Unsplash licence). Replace them with the venue's own photos for a client.

---

Designed and built by [Amadou Issiaka Abdoulaye](https://amadouissiaka.vercel.app) — web & mobile developer, Cotonou.
