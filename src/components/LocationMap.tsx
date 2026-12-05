import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Copy, MapPin, Navigation } from 'lucide-react'
import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { useI18n } from '../i18n'
import { cn, getOpenStatus, mapsDirectionsLink, mapsEmbedSrc, mapsSearchLink } from '../lib/utils'

/** Les aperçus intégrés (sandbox) bloquent les iframes externes : on y affiche seulement le plan stylisé. */
const canEmbedMap = import.meta.env.VITE_SANDBOX !== '1'

/** Plan stylisé aux couleurs du site : affiché pendant le chargement de Google Maps (ou à sa place en mode aperçu). */
function MapIllustration() {
  return (
    <svg viewBox="0 0 640 520" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="520" fill="var(--ivory)" />
      <g fill="var(--sand)" opacity="0.28">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 8 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={18 + c * 80 + (r % 2) * 14} y={20 + r * 62} width={58 - (c % 3) * 6} height={44} rx="3" />
          )),
        )}
      </g>
      <g stroke="var(--paper)" strokeWidth="9" fill="none" strokeLinecap="round">
        <path d="M-10 140 L 660 118" />
        <path d="M-10 262 C 200 250, 420 280, 660 252" />
        <path d="M210 -10 L 236 400" />
        <path d="M430 -10 C 420 140, 450 260, 470 400" />
      </g>
      <path d="M560 -10 C 520 80, 600 150, 560 230 S 540 330, 600 380 L 660 380 L 660 -10 Z" fill="var(--sand)" opacity="0.55" />
      <path d="M-10 410 C 120 392, 260 420, 380 404 S 560 396, 660 410 L 660 530 L -10 530 Z" fill="var(--ink)" opacity="0.9" />
      <g transform="translate(320 214)">
        <circle r="34" fill="var(--accent)" opacity="0.12">
          <animate attributeName="r" values="18;40;18" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.25;0;0.25" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="11" fill="var(--accent)" stroke="var(--ivory)" strokeWidth="3" />
      </g>
    </svg>
  )
}

/**
 * Carte de localisation : vraie carte Google Maps (zoom, déplacement, Street View via « Agrandir »)
 * centrée sur l'entrée exacte du restaurant, avec une fiche d'informations et les actions utiles.
 */
export function LocationMap() {
  const { lang, t, tx } = useI18n()
  const [ready, setReady] = useState(false)
  const [copied, setCopied] = useState(false)
  const [slow, setSlow] = useState(false)

  // Connexion lente ou carte bloquée : au bout de 10 s, on retire le message de chargement
  useEffect(() => {
    if (ready) return
    const timer = setTimeout(() => setSlow(true), 10_000)
    return () => clearTimeout(timer)
  }, [ready])
  const { contact } = site
  const status = getOpenStatus(lang)
  const fullAddress = `${contact.address.street}, ${contact.address.district}, ${contact.address.city}, ${tx(contact.address.country)}`

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${site.name} — ${fullAddress}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      /* presse-papiers indisponible : rien à faire */
    }
  }

  return (
    <div className="flex h-full flex-col">
      {/* Carte */}
      <div className="relative aspect-[4/5] overflow-hidden bg-sand/30 ring-1 ring-ink/10 sm:aspect-[5/4] lg:aspect-auto lg:min-h-[600px] lg:flex-1">
        {canEmbedMap && (
          <iframe
            key={lang}
            title={t(`Carte Google Maps : ${site.name}, ${fullAddress}`, `Google Map: ${site.name}, ${fullAddress}`)}
            src={mapsEmbedSrc(lang)}
            onLoad={() => setReady(true)}
            className={cn(
              'absolute inset-0 h-full w-full border-0 transition-opacity duration-700 [filter:saturate(0.85)_contrast(1.02)]',
              ready ? 'opacity-100' : 'opacity-0',
            )}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}

        {/* Plan stylisé pendant le chargement */}
        <AnimatePresence>
          {(!canEmbedMap || !ready) && (
            <motion.div className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
              <MapIllustration />
              {canEmbedMap && !slow && (
                <p className="absolute inset-x-0 top-6 text-center text-[13px] tracking-wide text-ink/55" aria-live="polite">
                  {t('Chargement de la carte…', 'Loading map…')}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fiche flottante (grand écran) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden p-6 lg:block">
          <div className="pointer-events-auto w-[23rem] bg-ivory/95 p-6 shadow-[0_24px_60px_-20px_rgba(21,21,21,0.45)] ring-1 ring-ink/10 backdrop-blur">
            <InfoCard status={status} fullAddress={fullAddress} copied={copied} onCopy={copyAddress} />
          </div>
        </div>
      </div>

      {/* Fiche sous la carte (téléphone, tablette) : la carte reste entièrement manipulable */}
      <div className="border-x border-b border-ink/10 bg-paper/70 p-5 sm:p-6 lg:hidden">
        <InfoCard status={status} fullAddress={fullAddress} copied={copied} onCopy={copyAddress} />
      </div>
    </div>
  )

}

function InfoCard({
  status,
  fullAddress,
  copied,
  onCopy,
}: {
  status: { open: boolean; label: string }
  fullAddress: string
  copied: boolean
  onCopy: () => void
}) {
  const { t } = useI18n()
  return (
    <>
      <div className="flex items-start gap-3">
        <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-accent text-ivory">
          <MapPin className="size-4" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="font-display text-[1.6rem] leading-tight">{site.name}</p>
          <p className="mt-1 text-[14.5px] leading-snug text-ink/70">{fullAddress}</p>
          <p className="mt-2 inline-flex items-center gap-2 text-[13px] text-ink/60">
            <span className={cn('size-2 rounded-full', status.open ? 'bg-emerald-600' : 'bg-ink/30')} aria-hidden />
            {status.label}
          </p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <a
          href={mapsDirectionsLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-5 text-[15px] font-medium text-ivory transition-colors hover:bg-ink"
        >
          <Navigation className="size-4" strokeWidth={1.75} aria-hidden /> {t('Itinéraire jusqu’au restaurant', 'Directions to the restaurant')}
        </a>
        <a
          href={mapsSearchLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 border border-ink/15 px-3 text-[13.5px] transition-colors hover:border-ink"
        >
          Google Maps <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
        </a>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 border border-ink/15 px-3 text-[13.5px] transition-colors hover:border-ink"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-700" strokeWidth={2} aria-hidden /> {t('Copiée', 'Copied')}
            </>
          ) : (
            <>
              <Copy className="size-3.5" strokeWidth={1.75} aria-hidden /> {t('Copier l’adresse', 'Copy address')}
            </>
          )}
        </button>
      </div>
    </>
  )
}
