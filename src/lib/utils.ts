import { site } from '../config/site'
import type { DayHours, Lang } from '../types'
import { intlLocale, pick } from './text'

/** Préfixe un chemin d'image public avec la base du déploiement (sous-dossier, CDN…). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ')

const priceFormatters: Record<Lang, Intl.NumberFormat> = {
  fr: new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }),
}
/** 12500 → « 12 500 FCFA » (fr) / « 12,500 FCFA » (en) */
export const formatPrice = (value: number, lang: Lang = 'fr') => `${priceFormatters[lang].format(value)} ${site.currency.label}`

/** Lien wa.me avec message pré-rempli */
export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.contact.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`

const mapsTarget = () => site.contact.mapsPlace?.trim() || `${site.contact.geo.lat},${site.contact.geo.lng}`

/** Itinéraire Google Maps jusqu'à l'entrée exacte (fiche officielle ou coordonnées GPS). */
export const mapsDirectionsLink = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsTarget())}`

export const mapsSearchLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.mapsPlace?.trim() || `${site.contact.geo.lat},${site.contact.geo.lng}`)}`

/** Carte Google Maps intégrable (sans clé API), dans la langue du visiteur. */
export const mapsEmbedSrc = (lang: Lang = 'fr') =>
  `https://www.google.com/maps?q=${encodeURIComponent(mapsTarget())}&z=${site.contact.mapZoom ?? 16}&hl=${lang}&output=embed`

/* ------------------------------ Avis ------------------------------ */

/**
 * Lien pour écrire un avis (lien personnalisé, sinon formulaire Google). Vide si rien n'est configuré.
 * placeId : Place ID trouvé automatiquement (sinon celui de site.ts).
 */
export const reviewWriteLink = (placeId?: string) => {
  const { reviewUrl, googlePlaceId } = site.reviews
  if (reviewUrl?.trim()) return reviewUrl.trim()
  const id = placeId?.trim() || googlePlaceId?.trim()
  return id ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(id)}` : ''
}

/** Lien pour lire les avis Google du restaurant. */
export const reviewsReadLink = (placeId?: string) => {
  const id = placeId?.trim() || site.reviews.googlePlaceId?.trim()
  return id ? `https://search.google.com/local/reviews?placeid=${encodeURIComponent(id)}` : ''
}

/* ------------------------------ Horaires ------------------------------ */

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const toHHMM = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

/** « 19 h 00 » en français, « 19:00 » en anglais */
export const prettyTime = (hhmm: string, lang: Lang = 'fr') => (lang === 'en' ? hhmm : hhmm.replace(':', ' h '))

export const hoursForDay = (day: number): DayHours | undefined => site.hours.find((h) => h.day === day)

/** Heure et jour actuels dans le fuseau du restaurant (et non celui du visiteur). */
export function nowInRestaurant(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return {
    isoDate: `${get('year')}-${get('month')}-${get('day')}`,
    day: weekdays.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

export type OpenStatus = { open: boolean; label: string }

export function getOpenStatus(lang: Lang = 'fr', date = new Date()): OpenStatus {
  const en = lang === 'en'
  const now = nowInRestaurant(date)
  const today = hoursForDay(now.day)
  const current = today?.services.find((s) => now.minutes >= toMinutes(s.open) && now.minutes < toMinutes(s.close))
  if (current) {
    const service = pick(current.label, lang).toLowerCase()
    return {
      open: true,
      label: en
        ? `Open · ${service} until ${prettyTime(current.close, lang)}`
        : `Ouvert · ${service} jusqu’à ${prettyTime(current.close, lang)}`,
    }
  }

  const laterToday = today?.services.find((s) => toMinutes(s.open) > now.minutes)
  if (laterToday)
    return {
      open: false,
      label: en ? `Closed · opens at ${prettyTime(laterToday.open, lang)}` : `Fermé · ouvre à ${prettyTime(laterToday.open, lang)}`,
    }

  for (let i = 1; i <= 7; i++) {
    const d = hoursForDay((now.day + i) % 7)
    if (d && d.services.length) {
      const dayName = pick(d.label, lang)
      const when = i === 1 ? (en ? 'tomorrow' : 'demain') : en ? `on ${dayName}` : dayName.toLowerCase()
      return {
        open: false,
        label: en
          ? `Closed · opens ${when} at ${prettyTime(d.services[0].open, lang)}`
          : `Fermé · ouvre ${when} à ${prettyTime(d.services[0].open, lang)}`,
      }
    }
  }
  return { open: false, label: en ? 'Closed' : 'Fermé' }
}

type SlotRules = { stepMinutes: number; lastMinutes: number; leadMinutes: number }

/** Créneaux pour une date AAAA-MM-JJ, groupés par service (libellé du service conservé tel quel). */
export function slotsForDate(
  isoDate: string,
  rules: SlotRules = {
    stepMinutes: site.reservation.slotMinutes,
    lastMinutes: site.reservation.lastSeatingMinutes,
    leadMinutes: 30,
  },
) {
  if (!isoDate) return []
  const [y, m, d] = isoDate.split('-').map(Number)
  const day = new Date(y, m - 1, d).getDay()
  const hours = hoursForDay(day)
  if (!hours) return []
  const now = nowInRestaurant()
  const isToday = isoDate === now.isoDate

  return hours.services
    .map((s) => {
      const slots: string[] = []
      for (let t = toMinutes(s.open); t <= toMinutes(s.close) - rules.lastMinutes; t += rules.stepMinutes) {
        if (!isToday || t >= now.minutes + rules.leadMinutes) slots.push(toHHMM(t))
      }
      return { service: s.label, slots }
    })
    .filter((g) => g.slots.length > 0)
}

/** Premier jour (aujourd'hui inclus) où une commande est possible, avec ses créneaux. */
export function nextOrderSlots() {
  const today = nowInRestaurant().isoDate
  const rules = { stepMinutes: site.order.slotMinutes, lastMinutes: site.order.lastOrderMinutes, leadMinutes: site.order.leadMinutes }
  for (let i = 0; i < 8; i++) {
    const iso = addDaysIso(today, i)
    const groups = slotsForDate(iso, rules)
    if (groups.length) return { isoDate: iso, isToday: i === 0, isTomorrow: i === 1, groups }
  }
  return null
}

export const formatLongDate = (isoDate: string, lang: Lang = 'fr') => {
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat(intlLocale(lang), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(y, m - 1, d),
  )
}

export const formatShortDate = (isoDate: string, lang: Lang = 'fr') => {
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat(intlLocale(lang), { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(y, m - 1, d))
}

export function addDaysIso(isoDate: string, days: number) {
  const [y, m, d] = isoDate.split('-').map(Number)
  const date = new Date(y, m - 1, d + days)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

/** Regroupe les jours consécutifs aux horaires identiques : « Mardi – Jeudi ». */
export function groupedHours(lang: Lang = 'fr') {
  const groups: { label: string; times: string[] }[] = []
  let prevKey = ''
  let start = ''
  const fmt = (d: DayHours) => d.services.map((s) => `${prettyTime(s.open, lang)} – ${prettyTime(s.close, lang)}`)
  site.hours.forEach((d, i) => {
    const key = fmt(d).join('|') || 'closed'
    const label = pick(d.label, lang)
    if (key === prevKey && groups.length) {
      groups[groups.length - 1].label = `${start} – ${label}`
    } else {
      start = label
      groups.push({ label, times: fmt(d) })
    }
    prevKey = key
    if (i === site.hours.length - 1) prevKey = ''
  })
  return groups
}
