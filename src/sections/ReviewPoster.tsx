import { ArrowLeft, Printer } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { site } from '../config/site'
import { Logo, WaveLine } from '../components/ui'
import { whatsappLink } from '../lib/utils'
import { qrSvg } from '../lib/qr'
import { useGoogleReviews } from '../useGoogleReviews'

/**
 * AFFICHE « LAISSEZ-NOUS UN AVIS » À IMPRIMER
 * Ouvrir le site avec ?print=avis (ex. https://mon-resto.netlify.app/?print=avis)
 * puis « Imprimer » : format A5, à poser sur les tables, au comptoir ou avec l'addition.
 * Le QR code mène au formulaire d'avis Google (ou, à défaut, au WhatsApp du restaurant).
 */
export function ReviewPoster() {
  // Fiche Google : Place ID de site.ts, ou trouvée automatiquement (clé API + nom de fiche)
  const { writeLink: google } = useGoogleReviews(true)
  const target = google || whatsappLink(`Bonjour ${site.name}, je souhaite partager mon avis sur ma visite : `)
  const svg = useMemo(() => qrSvg(target, site.theme.colors.ink), [target])

  useEffect(() => {
    document.title = `${site.name} — QR avis`
  }, [])

  return (
    <div className="min-h-screen bg-sand/40 py-10 print:bg-white print:py-0">
      <style>{'@page { size: A5 portrait; margin: 0 } @media print { html, body { background: #fff } }'}</style>

      {/* Barre d'outils (masquée à l'impression) */}
      <div className="mx-auto mb-8 flex max-w-[148mm] flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <a href="./" className="inline-flex items-center gap-2 text-sm text-ink/70 hover:text-ink">
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden /> Retour au site
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 bg-ink px-5 text-sm font-medium text-ivory hover:bg-accent"
        >
          <Printer className="size-4" strokeWidth={1.5} aria-hidden /> Imprimer (A5)
        </button>
        {!google && (
          <p className="w-full bg-ivory p-3 text-[13px] text-ink/70">
            Aucune fiche Google trouvée : le QR code mène pour l’instant au WhatsApp du restaurant. Renseignez{' '}
            <code className="font-mono text-[12px]">reviews.googlePlaceId</code> (ou <code className="font-mono text-[12px]">contact.mapsPlace</code>{' '}
            avec une clé API) dans <code className="font-mono text-[12px]">src/config/site.ts</code>.
          </p>
        )}
      </div>

      {/* Affiche A5 */}
      <article className="mx-auto flex h-[210mm] w-[148mm] flex-col items-center justify-between bg-ivory px-[14mm] py-[14mm] text-center text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] print:shadow-none">
        <header className="flex flex-col items-center">
          <Logo name={site.name} className="text-ink" />
          <WaveLine className="mt-4 w-24 text-accent" animate={false} />
        </header>

        <div>
          <p className="font-display text-[15px] italic text-accent">Votre avis compte · Your opinion matters</p>
          <h1 className="mt-3 text-[30px] leading-[1.05]">
            Vous avez aimé votre repas ?
            <br />
            <em className="italic text-accent">Dites-le en 30 secondes.</em>
          </h1>
          <p className="mt-2 font-display text-[17px] italic text-ink/60">Enjoyed your meal? Tell us in 30 seconds.</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="rounded-[10px] border border-ink/15 bg-white p-[5mm]">
            {svg ? (
              <div className="size-[52mm] [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
            ) : (
              <div className="size-[52mm]" />
            )}
          </div>
          <p className="mt-3 text-[12px] font-medium tracking-[0.18em] text-ink/70 uppercase">
            {google ? 'Scannez · Scan · Google' : 'Scannez · Scan · WhatsApp'}
          </p>
        </div>

        <ol className="grid w-full grid-cols-3 gap-3 text-[11.5px] leading-snug text-ink/70">
          <li>
            <span className="mx-auto mb-1.5 grid size-7 place-items-center rounded-full bg-accent font-display text-[15px] text-ivory">1</span>
            Ouvrez l’appareil photo
            <span className="block text-ink/45">Open your camera</span>
          </li>
          <li>
            <span className="mx-auto mb-1.5 grid size-7 place-items-center rounded-full bg-accent font-display text-[15px] text-ivory">2</span>
            {google ? 'Choisissez vos étoiles' : 'Écrivez-nous'}
            <span className="block text-ink/45">{google ? 'Pick your stars' : 'Send us a message'}</span>
          </li>
          <li>
            <span className="mx-auto mb-1.5 grid size-7 place-items-center rounded-full bg-accent font-display text-[15px] text-ivory">3</span>
            Quelques mots suffisent
            <span className="block text-ink/45">A few words are enough</span>
          </li>
        </ol>

        <footer className="font-display text-[22px] italic text-accent">Merci ! · Thank you!</footer>
      </article>
    </div>
  )
}
