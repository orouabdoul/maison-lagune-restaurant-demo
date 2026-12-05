import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { site } from '../config/site'
import { cn, getOpenStatus, mapsDirectionsLink, nowInRestaurant, prettyTime, whatsappLink } from '../lib/utils'
import { Reveal, SectionTitle, SocialIcon, WhatsAppIcon } from '../components/ui'
import { useI18n } from '../i18n'
import { LocationMap } from '../components/LocationMap'

export function Contact() {
  const { lang, t, tx } = useI18n()
  const status = getOpenStatus(lang)
  const today = nowInRestaurant().day
  const { contact } = site

  return (
    <section id="contact" className="on-light section-pad bg-ivory" aria-labelledby="contact-titre">
      <div className="container-lux">
        <SectionTitle
          kicker={t('Nous trouver', 'Find us')}
          title={
            <span id="contact-titre">
              {t(`Au cœur de ${contact.address.district}, `, `In the heart of ${contact.address.district}, `)}
              <em className="italic text-accent">{t('à deux pas de la mer.', 'a stone’s throw from the sea.')}</em>
            </span>
          }
          className="max-w-3xl"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Coordonnées */}
          <div className="grid content-start gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <Reveal>
              <h3 className="flex items-center gap-2 font-sans text-sm font-medium tracking-normal text-accent">
                <MapPin className="size-4" strokeWidth={1.5} aria-hidden /> {t('Adresse', 'Address')}
              </h3>
              <address className="mt-3 font-display text-[1.65rem] not-italic leading-snug">
                {contact.address.street}, {contact.address.district}
                <br />
                {contact.address.city}, {tx(contact.address.country)}
              </address>
              <a
                href={mapsDirectionsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm underline underline-offset-4 hover:text-accent"
              >
                <Navigation className="size-3.5" strokeWidth={1.5} aria-hidden /> {t('Itinéraire vers le restaurant', 'Directions to the restaurant')}
              </a>
            </Reveal>

            <Reveal delay={0.06}>
              <h3 className="flex items-center gap-2 font-sans text-sm font-medium tracking-normal text-accent">
                <Phone className="size-4" strokeWidth={1.5} aria-hidden /> {t('Contact', 'Contact')}
              </h3>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <a href={`tel:${contact.phone}`} className="font-display text-[1.65rem] leading-snug hover:text-accent">
                    {contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] hover:text-accent"
                  >
                    <WhatsAppIcon className="size-4" /> WhatsApp · {contact.phoneDisplay}
                  </a>
                </li>
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 break-all text-[15px] hover:text-accent">
                      <Mail className="size-4 shrink-0" strokeWidth={1.5} aria-hidden /> {contact.email}
                    </a>
                  </li>
                )}
              </ul>
              {site.socials.length > 0 && (
              <ul className="mt-6 flex gap-2" aria-label={t('Réseaux sociaux', 'Social media')}>
                {site.socials.map((s) => (
                  <li key={s.network}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} ${s.handle}`}
                      className="grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:border-accent hover:bg-accent hover:text-ivory"
                    >
                      <SocialIcon network={s.network} />
                    </a>
                  </li>
                ))}
              </ul>
              )}
            </Reveal>

            <Reveal delay={0.12} className="sm:col-span-2 lg:col-span-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-sans text-sm font-medium tracking-normal text-accent">
                  <Clock className="size-4" strokeWidth={1.5} aria-hidden /> {t('Horaires', 'Opening hours')}
                </h3>
                <span className="inline-flex items-center gap-2 text-[13px] text-ink/60">
                  <span className={cn('size-2 rounded-full', status.open ? 'bg-emerald-600' : 'bg-ink/30')} aria-hidden />
                  {status.label}
                </span>
              </div>
              <table className="mt-3 w-full text-[15px]">
                <caption className="sr-only">{t('Horaires d’ouverture', 'Opening hours')}</caption>
                <tbody>
                  {site.hours.map((d) => {
                    const isToday = d.day === today
                    return (
                      <tr key={d.day} className={cn('border-b border-ink/8 last:border-0', isToday && 'font-medium')}>
                        <th scope="row" className="py-2.5 pr-4 text-left font-normal">
                          <span className={cn(isToday && 'font-medium text-accent')}>{tx(d.label)}</span>
                          {isToday && <span className="sr-only"> ({t('aujourd’hui', 'today')})</span>}
                        </th>
                        <td className={cn('py-2.5 text-right tabular-nums', !d.services.length && 'text-ink/45')}>
                          {d.services.length
                            ? d.services.map((s) => (
                                <span key={tx(s.label)} className="block whitespace-nowrap sm:inline sm:[&+&]:before:content-['_·_']">
                                  {prettyTime(s.open, lang)} – {prettyTime(s.close, lang)}
                                </span>
                              ))
                            : t('Fermé', 'Closed')}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </Reveal>
          </div>

          {/* Carte Google Maps */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <LocationMap />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
