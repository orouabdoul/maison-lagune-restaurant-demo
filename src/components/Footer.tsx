import { ArrowUp } from 'lucide-react'
import { site } from '../config/site'
import { groupedHours, whatsappLink } from '../lib/utils'
import { LinkButton, Logo, SocialIcon, WaveLine } from './ui'
import { useI18n } from '../i18n'

export function Footer() {
  const year = new Date().getFullYear()
  const { contact } = site
  const { lang, t, tx } = useI18n()

  return (
    <footer className="relative overflow-hidden bg-ink pt-24 text-ivory sm:pt-32">
      <div className="container-lux">
        <div className="flex flex-col gap-10 border-b border-ivory/10 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-3xl font-display text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.98]">
            {t('À très vite, ', 'See you soon, ')}<em className="italic text-sand">{t('à table.', 'at the table.')}</em>
          </p>
          <LinkButton href="#reserver" variant="accent" arrow>
            {t('Réserver une table', 'Book a table')}
          </LinkButton>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#accueil" aria-label={t(`${site.name}, retour à l’accueil`, `${site.name}, back to top`)}>
              <Logo name={site.name} />
            </a>
            <p className="mt-5 max-w-xs text-[15px] text-ivory/60">
              {t(
                `${tx(site.tagline)} à ${contact.address.city}. Cuisine de saison, produits de la côte et du marché, service attentionné.`,
                `${tx(site.tagline)} in ${contact.address.city}. Seasonal cooking, produce from the coast and the market, attentive service.`,
              )}
            </p>
            {site.socials.length > 0 && (
            <ul className="mt-6 flex gap-2" aria-label={t('Réseaux sociaux', 'Social media')}>
              {site.socials.map((s) => (
                <li key={s.network}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} ${s.handle}`}
                    className="grid size-11 place-items-center rounded-full border border-ivory/15 transition-colors hover:border-sand hover:bg-sand hover:text-ink"
                  >
                    <SocialIcon network={s.network} />
                  </a>
                </li>
              ))}
            </ul>
            )}
          </div>

          <nav aria-label={t('Navigation de pied de page', 'Footer navigation')} className="lg:col-span-2">
            <h2 className="font-sans text-sm font-medium text-sand">{t('Navigation', 'Navigation')}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ivory/75">
              <li>
                <a href="#accueil" className="hover:text-ivory">
                  {t('Accueil', 'Home')}
                </a>
              </li>
              {site.nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="hover:text-ivory">
                    {tx(n.label)}
                  </a>
                </li>
              ))}
              <li>
                <a href="#reserver" className="hover:text-ivory">
                  {t('Réservation', 'Booking')}
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-sm font-medium text-sand">{t('Coordonnées', 'Contact details')}</h2>
            <address className="mt-4 space-y-2.5 text-[15px] not-italic text-ivory/75">
              <p>
                {contact.address.street}, {contact.address.district}
                <br />
                {contact.address.city}, {tx(contact.address.country)}
              </p>
              <p>
                <a href={`tel:${contact.phone}`} className="hover:text-ivory">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                  WhatsApp
                </a>
              </p>
              {contact.email && (
                <p>
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-ivory">
                    {contact.email}
                  </a>
                </p>
              )}
            </address>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-sm font-medium text-sand">{t('Horaires', 'Opening hours')}</h2>
            <ul className="mt-4 space-y-3.5 text-[15px] text-ivory/75">
              {groupedHours(lang).map((g) => (
                <li key={g.label}>
                  <span className="block text-ivory">{g.label}</span>
                  <span className="block tabular-nums text-ivory/55">{g.times.length ? g.times.join(' · ') : t('Fermé', 'Closed')}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/10 py-8 text-[13px] text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {t('Tous droits réservés.', 'All rights reserved.')}
            {site.credit.showInFooter && (
              <span className="mt-1 block sm:ml-2 sm:mt-0 sm:inline">
                {t('Site créé par', 'Website by')}{' '}
                <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className="text-ivory/85 underline underline-offset-2 hover:text-ivory">
                  {site.credit.name}
                </a>
              </span>
            )}
          </p>
          <a href="#accueil" className="inline-flex items-center gap-2 hover:text-ivory">
            {t('Retour en haut', 'Back to top')} <ArrowUp className="size-3.5" strokeWidth={1.5} aria-hidden />
          </a>
        </div>
      </div>
      <WaveLine className="pointer-events-none absolute -bottom-1 left-0 h-8 w-full text-sand/10" animate={false} />
    </footer>
  )
}
