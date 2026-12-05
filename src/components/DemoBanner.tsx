import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { site } from '../config/site'
import { useI18n } from '../i18n'

const KEY = 'demo-banner-closed'

/**
 * Bandeau du mode démonstration : indique que le restaurant est fictif
 * et transforme chaque visite en contact pour le créateur du site.
 * Sa hauteur est exposée dans la variable CSS --demo-h (la barre de navigation se place dessous).
 */
export function DemoBanner() {
  const { t, tx } = useI18n()
  const [closed, setClosed] = useState(() => {
    try {
      return window.sessionStorage.getItem(KEY) === '1'
    } catch {
      return false
    }
  })
  const visible = site.demo.enabled && !closed

  useEffect(() => {
    document.documentElement.style.setProperty('--demo-h', visible ? '40px' : '0px')
  }, [visible])

  if (!visible) return null

  const contact = `https://wa.me/${site.credit.whatsapp}?text=${encodeURIComponent(
    t(
      `Bonjour ${site.credit.name.split(' ')[0]}, j'ai vu la démo « ${site.name} » et je voudrais un site pour mon restaurant.`,
      `Hello ${site.credit.name.split(' ')[0]}, I saw the “${site.name}” demo and I would like a website for my restaurant.`,
    ),
  )}`

  return (
    <div
      role="region"
      aria-label={t('Site de démonstration', 'Demo website')}
      className="fixed inset-x-0 top-0 z-[60] flex h-10 items-center justify-center gap-2.5 bg-sand pl-3 pr-10 sm:gap-3 sm:px-10 text-[12.5px] text-ink sm:text-[13px]"
    >
      <p className="truncate">
        <strong className="font-semibold">{t('Démo', 'Demo')}</strong>
        <span> · {t('restaurant fictif', 'fictional restaurant')}</span>
        <span className="hidden sm:inline">
          {' '}
          · {t('site créé par', 'website by')}{' '}
          <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:no-underline">
            {site.credit.name}
          </a>
          <span className="hidden lg:inline">, {tx(site.credit.role).toLowerCase()}</span>
        </span>
      </p>
      <a
        href={contact}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-3 py-1 font-medium text-ivory hover:bg-accent"
      >
        <span className="sm:hidden">{t('Je veux le même', 'I want one')}</span>
        <span className="hidden sm:inline">{t('Le même pour mon restaurant', 'I want one too')}</span> <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
      </a>
      <button
        type="button"
        onClick={() => {
          setClosed(true)
          try {
            window.sessionStorage.setItem(KEY, '1')
          } catch {
            /* ignore */
          }
        }}
        aria-label={t('Fermer le bandeau', 'Close banner')}
        className="absolute right-1.5 grid size-8 cursor-pointer place-items-center rounded-full hover:bg-ink/10"
      >
        <X className="size-4" strokeWidth={1.75} />
      </button>
    </div>
  )
}
