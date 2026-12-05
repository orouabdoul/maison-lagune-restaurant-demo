import { useEffect, useState } from 'react'
import { site } from './config/site'
import { useI18n } from './i18n'
import { fetchLivePlace, liveRatingEnabled, type LivePlace } from './lib/googlePlace'
import { reviewWriteLink, reviewsReadLink } from './lib/utils'

export type DisplayedRating = { value: number; count: number; live: boolean; asOf?: string }

/**
 * Avis Google à afficher : données en direct si la clé API est configurée (et `active`),
 * sinon la note saisie dans site.ts. Ne renvoie jamais de note inventée.
 */
export function useGoogleReviews(active: boolean) {
  const { lang } = useI18n()
  const [live, setLive] = useState<LivePlace | null>(null)

  useEffect(() => {
    if (!active || !liveRatingEnabled()) return
    let alive = true
    fetchLivePlace(lang).then((p) => {
      if (alive) setLive(p)
    })
    return () => {
      alive = false
    }
  }, [active, lang])

  const placeId = site.reviews.googlePlaceId?.trim() || live?.id || ''
  const stat = site.reviews.rating
  const rating: DisplayedRating | null =
    live && live.rating !== null && live.count !== null
      ? { value: live.rating, count: live.count, live: true }
      : stat
        ? { value: stat.value, count: stat.count, live: false, asOf: stat.asOf }
        : null

  return {
    placeId,
    rating,
    writeLink: reviewWriteLink(placeId),
    readLink: live?.mapsUri || reviewsReadLink(placeId),
  }
}
