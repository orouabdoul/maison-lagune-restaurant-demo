import { site } from '../config/site'
import type { Lang } from '../types'

/* ------------------------------------------------------------------
 * NOTE GOOGLE EN DIRECT (API Places, via Maps JavaScript API)
 *
 * Activée seulement si une clé est fournie dans .env.local :
 *   VITE_GOOGLE_MAPS_API_KEY=AIza...
 * Sans clé, le site utilise la note saisie dans site.ts (reviews.rating).
 *
 * Fiche du restaurant :
 *   - reviews.googlePlaceId renseigné → lecture directe de la fiche ;
 *   - sinon contact.mapsPlace (ex. « La Pirogue, Rue 104B, Cotonou ») → la fiche
 *     est trouvée automatiquement par une recherche Google près de contact.geo.
 *
 * Coût : rating + userRatingCount = SKU « Place Details Enterprise » (ou « Text Search
 * Enterprise » pour la recherche par nom). Un seul appel par visite, et seulement quand
 * la section Avis s'affiche à l'écran.
 * ------------------------------------------------------------------ */

export type LivePlace = {
  id: string
  name: string
  rating: number | null
  count: number | null
  mapsUri: string | null
}

type PlaceLike = {
  id?: string
  displayName?: string | null
  rating?: number | null
  userRatingCount?: number | null
  googleMapsURI?: string | null
  fetchFields: (options: { fields: string[] }) => Promise<unknown>
}

type PlacesLibrary = {
  Place: {
    new (options: { id: string; requestedLanguage?: string }): PlaceLike
    searchByText: (request: {
      textQuery: string
      fields: string[]
      maxResultCount?: number
      language?: string
      locationBias?: { lat: number; lng: number }
    }) => Promise<{ places: PlaceLike[] }>
  }
}

declare global {
  interface Window {
    google?: { maps?: { importLibrary?: (name: string) => Promise<unknown> } }
    __gmapsReady?: () => void
  }
}

export const googleApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? ''

/** Le direct est possible : clé présente + fiche identifiable (Place ID ou nom de fiche). */
export const liveRatingEnabled = () =>
  Boolean(googleApiKey && (site.reviews.googlePlaceId?.trim() || site.contact.mapsPlace?.trim()))

const FIELDS = ['id', 'displayName', 'rating', 'userRatingCount', 'googleMapsURI']
const CACHE_KEY = 'google-place-live'

let scriptPromise: Promise<void> | null = null
let placePromise: Promise<LivePlace | null> | null = null

function loadMapsApi(lang: Lang): Promise<void> {
  if (window.google?.maps?.importLibrary) return Promise.resolve()
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise<void>((resolve, reject) => {
    window.__gmapsReady = () => resolve()
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(googleApiKey)}&v=weekly&loading=async&language=${lang}&callback=__gmapsReady`
    s.async = true
    s.onerror = () => reject(new Error('Chargement de Google Maps impossible'))
    document.head.appendChild(s)
  })
  return scriptPromise
}

const toLive = (p: PlaceLike): LivePlace | null =>
  p.id
    ? {
        id: p.id,
        name: p.displayName ?? '',
        rating: typeof p.rating === 'number' ? p.rating : null,
        count: typeof p.userRatingCount === 'number' ? p.userRatingCount : null,
        mapsUri: p.googleMapsURI ?? null,
      }
    : null

/**
 * Récupère la fiche Google (une seule fois par visite : résultat gardé pour la session du navigateur).
 * Renvoie null en cas d'erreur (clé invalide, quota, réseau) : le site retombe alors sur la note saisie.
 */
export function fetchLivePlace(lang: Lang): Promise<LivePlace | null> {
  if (!liveRatingEnabled()) return Promise.resolve(null)
  if (placePromise) return placePromise

  try {
    const cached = window.sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      const parsed = JSON.parse(cached) as LivePlace
      if (parsed?.id) return (placePromise = Promise.resolve(parsed))
    }
  } catch {
    /* stockage indisponible */
  }

  placePromise = (async () => {
    try {
      await loadMapsApi(lang)
      const { Place } = (await window.google!.maps!.importLibrary!('places')) as PlacesLibrary
      const placeId = site.reviews.googlePlaceId?.trim()
      let result: LivePlace | null = null

      if (placeId) {
        const place = new Place({ id: placeId, requestedLanguage: lang })
        await place.fetchFields({ fields: FIELDS })
        result = toLive(place)
      } else {
        const query = site.contact.mapsPlace!.trim()
        const { places } = await Place.searchByText({
          textQuery: query,
          fields: FIELDS,
          maxResultCount: 1,
          language: lang,
          locationBias: site.contact.geo,
        })
        result = places[0] ? toLive(places[0]) : null
        if (result && import.meta.env.DEV) {
          console.info(
            `[Google] Fiche trouvée pour « ${query} » : ${result.name} (${result.id}). ` +
              `Copiez ce Place ID dans reviews.googlePlaceId pour la fixer.`,
          )
        }
      }

      try {
        if (result) window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(result))
      } catch {
        /* ignore */
      }
      return result
    } catch (err) {
      if (import.meta.env.DEV) console.warn('[Google] Note en direct indisponible :', err)
      placePromise = null
      return null
    }
  })()
  return placePromise
}
