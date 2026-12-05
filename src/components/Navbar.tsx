import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import { cn, whatsappLink } from '../lib/utils'
import { Logo, LinkButton, WhatsAppIcon } from './ui'
import { LangSwitch } from './LangSwitch'
import { useI18n } from '../i18n'

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const sectionIds = ['accueil', ...site.nav.map((n) => n.id), 'reserver']

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const { t, tx } = useI18n()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) setTimeout(() => firstLinkRef.current?.focus(), 350)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled && !open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-[var(--demo-h,0px)] z-50 transition-[top,background-color,color,box-shadow,backdrop-filter] duration-500 ease-lux',
        solid ? 'on-light bg-ivory/88 text-ink shadow-[0_1px_0_rgba(21,21,21,0.08)] backdrop-blur-xl' : 'bg-transparent text-ivory',
      )}
    >
      <nav aria-label={t('Navigation principale', 'Main navigation')} className="container-lux flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <a href="#accueil" className="relative z-10" aria-label={t(`${site.name}, retour à l’accueil`, `${site.name}, back to top`)} onClick={() => setOpen(false)}>
          <Logo name={site.name} />
        </a>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-9">
          {site.nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className="group relative whitespace-nowrap py-2 text-[15px] tracking-wide"
              >
                {tx(item.label)}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-lux',
                    active === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LangSwitch className="relative z-10" />
          <span className="hidden sm:block">
            <LinkButton href="#reserver" variant={solid ? 'accent' : 'outline-light'} className="min-h-11 px-5">
              {t('Réserver une table', 'Book a table')}
            </LinkButton>
          </span>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t('Fermer le menu', 'Close menu') : t('Ouvrir le menu', 'Open menu')}
            className="relative z-10 grid size-12 cursor-pointer place-items-center lg:hidden"
          >
            {open ? <X strokeWidth={1.25} className="size-7" /> : <Menu strokeWidth={1.25} className="size-7" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 -z-0 flex flex-col bg-ink text-ivory lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="container-lux flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-28">
              <ul className="space-y-1">
                {[{ id: 'accueil', label: { fr: 'Accueil', en: 'Home' } }, ...site.nav].map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between border-b border-ivory/10 py-3 font-display text-[2.4rem] leading-tight"
                    >
                      {tx(item.label)}
                      {active === item.id && <span className="size-1.5 rounded-full bg-sand" aria-hidden />}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-10 space-y-6"
              >
                <LinkButton href="#reserver" onClick={() => setOpen(false)} className="w-full" arrow>
                  {t('Réserver une table', 'Book a table')}
                </LinkButton>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ivory/70">
                  <a href={`tel:${site.contact.phone}`} className="inline-flex items-center gap-2">
                    <Phone className="size-4" strokeWidth={1.5} aria-hidden /> {site.contact.phoneDisplay}
                  </a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="size-4" /> WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
