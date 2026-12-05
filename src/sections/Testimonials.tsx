import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useRef, useState } from 'react'
import { useGoogleReviews } from '../useGoogleReviews'
import { site } from '../config/site'
import { testimonials } from '../content/experience'
import { cn, formatLongDate, whatsappLink } from '../lib/utils'
import { LinkButton, Reveal, WaveLine, WhatsAppIcon } from '../components/ui'
import { useI18n } from '../i18n'

/** Logo « G » de Google (couleurs officielles), pour signaler clairement d'où viennent la note et les avis. */
function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn('size-5', className)}>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

/** Étoiles avec remplissage partiel (ex. 4,4 → 4 étoiles pleines et 40 % de la cinquième). */
export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn('relative inline-flex', className)} aria-hidden>
      <span className="flex gap-0.5 text-ivory/25">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-5 fill-current" strokeWidth={0} />
        ))}
      </span>
      <span className="absolute inset-0 flex gap-0.5 overflow-hidden text-[#FBBC04]" style={{ width: `${(value / 5) * 100}%` }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-5 shrink-0 fill-current" strokeWidth={0} />
        ))}
      </span>
    </span>
  )
}

/**
 * Section « Avis » :
 *  - note Google réelle (si renseignée dans site.ts) et lien vers tous les avis ;
 *  - avis choisis (content/experience.ts), uniquement réels et avec accord ;
 *  - bouton « Laisser un avis Google » + retour privé par WhatsApp.
 * Rien n'est inventé : sans configuration, la section invite simplement à donner son avis.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const { lang, t, tx } = useI18n()
  const item = testimonials[index]
  // La note en direct n'est demandée à Google que lorsque la section approche de l'écran
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '400px 0px' })
  const { rating, writeLink, readLink } = useGoogleReviews(inView)
  const ratingValue = rating ? new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating.value) : ''
  const ratingCount = rating ? new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'fr-FR').format(rating.count) : ''
  const feedbackLink = whatsappLink(
    t(`Bonjour ${site.name}, je souhaite partager mon avis sur ma visite : `, `Hello ${site.name}, I would like to share feedback on my visit: `),
  )

  return (
    <section ref={sectionRef} aria-labelledby="avis-titre" className="relative overflow-hidden bg-accent py-24 text-ivory sm:py-32">
      <WaveLine className="absolute left-0 top-10 h-6 w-full text-ivory/15" animate={false} />
      <div className="container-lux relative">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="kicker text-sand">{t('Avis clients', 'Guest reviews')}</p>
            <h2 id="avis-titre" className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.04]">
              {t('Vous avez dîné chez nous ? ', 'Dined with us? ')}
              <em className="italic">{t('Racontez-nous votre soirée.', 'Tell us about your evening.')}</em>
            </h2>
            <p className="mt-6 max-w-xl text-ivory/80">
              {writeLink
                ? t(
                    'Votre avis aide d’autres gourmands à nous trouver, et chaque mot est lu par le chef et son équipe. Trente secondes suffisent.',
                    'Your review helps other food lovers find us, and every word is read by the chef and the team. It only takes thirty seconds.',
                  )
                : t(
                    'Un plat qui vous a marqué, un service à saluer, une idée pour la prochaine carte : chaque mot est lu par le chef et son équipe.',
                    'A dish you loved, a team member to thank, an idea for the next menu: every word is read by the chef and the team.',
                  )}
            </p>
          </Reveal>

          {/* Note Google (réelle, relevée sur la fiche) */}
          {rating && (
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <a
                href={readLink || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-ivory/20 bg-ink/15 p-6 transition-colors hover:border-ivory/50"
              >
                <span className="flex items-center gap-2 text-sm text-ivory/75">
                  <span className="grid size-7 place-items-center rounded-full bg-ivory">
                    <GoogleG className="size-4" />
                  </span>
                  {t('Note Google', 'Google rating')}
                </span>
                <span className="mt-4 flex items-end gap-4">
                  <span className="font-display text-6xl leading-none">{ratingValue}</span>
                  <span className="pb-1.5">
                    <Stars value={rating.value} />
                    <span className="mt-1 block text-[13px] text-ivory/70">
                      {t(`${ratingCount} avis`, `${ratingCount} reviews`)}
                    </span>
                  </span>
                </span>
                <span className="sr-only">
                  {t(`${ratingValue} sur 5, ${ratingCount} avis Google`, `${ratingValue} out of 5, ${ratingCount} Google reviews`)}
                </span>
                {readLink && (
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] text-sand group-hover:underline">
                    {t('Lire les avis sur Google', 'Read the reviews on Google')} <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
                  </span>
                )}
                <span className="mt-2 flex items-center gap-1.5 text-[11.5px] text-ivory/50">
                  {rating.live ? (
                    <>
                      <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden /> {t('En direct de Google', 'Live from Google')}
                    </>
                  ) : (
                    rating.asOf && (
                      <>
                        {t('Relevé le', 'As of')} {formatLongDate(rating.asOf, lang)}
                      </>
                    )
                  )}
                </span>
              </a>
            </Reveal>
          )}
        </div>

        {/* Avis choisis (réels uniquement) */}
        {item && (
          <div className="mx-auto mt-16 max-w-4xl border-t border-ivory/15 pt-14 text-center">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                <blockquote className="font-display text-[clamp(1.7rem,3.4vw,2.7rem)] leading-tight">
                  {t('« ', '“')}
                  {tx(item.quote)}
                  {t(' »', '”')}
                </blockquote>
                <figcaption className="mt-8 text-sm text-ivory/75">
                  <span className="font-medium text-ivory">{item.author}</span>
                  {item.context && <> · {tx(item.context)}</>}
                  {item.source && (
                    <>
                      {' '}
                      · {t('Avis', 'Review on')} {item.source}
                    </>
                  )}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            {testimonials.length > 1 && (
              <div className="mt-10 flex justify-center gap-3">
                <button
                  type="button"
                  aria-label={t('Avis précédent', 'Previous review')}
                  onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
                  className="grid size-12 cursor-pointer place-items-center rounded-full border border-ivory/30 hover:bg-ivory hover:text-accent"
                >
                  <ChevronLeft className="size-5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  aria-label={t('Avis suivant', 'Next review')}
                  onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
                  className="grid size-12 cursor-pointer place-items-center rounded-full border border-ivory/30 hover:bg-ivory hover:text-accent"
                >
                  <ChevronRight className="size-5" strokeWidth={1.5} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <Reveal delay={0.15} className="mt-14 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {writeLink ? (
            <>
              <a
                href={writeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-3 bg-ivory px-7 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-sand"
              >
                <GoogleG /> {t('Laisser un avis Google', 'Leave a Google review')}
              </a>
              <a
                href={feedbackLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 items-center justify-center gap-2.5 border border-ivory/35 px-6 py-3.5 text-[15px] transition-colors hover:border-ivory hover:bg-ivory/10"
              >
                <WhatsAppIcon className="size-4" /> {t('Une remarque ? Écrivez-nous en privé', 'Any concern? Message us privately')}
              </a>
            </>
          ) : (
            <LinkButton href={feedbackLink} variant="light" arrow>
              {t('Partager mon avis', 'Share my feedback')}
            </LinkButton>
          )}
        </Reveal>
      </div>
    </section>
  )
}
