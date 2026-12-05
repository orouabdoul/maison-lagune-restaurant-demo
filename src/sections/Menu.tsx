import { AnimatePresence, motion } from 'motion/react'
import { Sparkles, Leaf, Flame, WheatOff, GlassWater, ShoppingBag } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { menu, dietLabels } from '../content/menu'
import { cn, formatPrice } from '../lib/utils'
import { LinkButton, Reveal, SectionTitle, SmartImage } from '../components/ui'
import { AddToOrder } from '../components/OrderControls'
import { site } from '../config/site'
import { useI18n } from '../i18n'
import type { DietTag, MenuItem } from '../types'

const tagIcons: Record<DietTag, typeof Leaf> = {
  vegetarien: Leaf,
  epice: Flame,
  'sans-gluten': WheatOff,
  'sans-alcool': GlassWater,
}

function Dish({ item }: { item: MenuItem }) {
  const { lang, t, tx } = useI18n()
  const name = tx(item.name)
  return (
    <article className="group grid grid-cols-[88px_minmax(0,1fr)] gap-5 py-7 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-7">
      <SmartImage
        src={item.image}
        alt={name}
        className="aspect-square w-full"
        imgClassName="group-hover:scale-110"
      />
      <div className="min-w-0">
        <div className="flex items-baseline gap-3">
          <h4 className="font-display text-[1.45rem] leading-tight sm:text-[1.6rem]">{name}</h4>
          <span className="leader hidden sm:block" aria-hidden />
          <span className="ml-auto shrink-0 whitespace-nowrap pl-2 font-medium tabular-nums text-accent sm:ml-0">
            {formatPrice(item.price, lang)}
          </span>
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{tx(item.description)}</p>
        {(item.signature || item.highlight || item.tags?.length) && (
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-ink/60">
            {item.signature && (
              <li className="inline-flex items-center gap-1.5 font-medium text-accent">
                <Sparkles className="size-3.5" strokeWidth={1.5} aria-hidden /> {t('Signature du chef', 'Chef’s signature')}
              </li>
            )}
            {item.highlight && <li className="font-display text-[15px] italic text-ink/80">{tx(item.highlight)}</li>}
            {item.tags?.map((tag) => {
              const Icon = tagIcons[tag]
              return (
                <li key={tag} className="inline-flex items-center gap-1.5">
                  <Icon className="size-3.5" strokeWidth={1.5} aria-hidden /> {tx(dietLabels[tag])}
                </li>
              )
            })}
          </ul>
        )}
        <AddToOrder id={item.id} name={name} className="mt-4" />
      </div>
    </article>
  )
}

export function Menu() {
  const { t, tx } = useI18n()
  const [activeId, setActiveId] = useState(menu[0]?.id)
  const tabsRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const active = menu.find((c) => c.id === activeId) ?? menu[0]

  const select = (id: string, focus = false) => {
    setActiveId(id)
    const btn = tabsRef.current?.querySelector<HTMLButtonElement>(`[data-tab="${id}"]`)
    btn?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    if (focus) btn?.focus()
    // Si la barre d'onglets est collée en haut, remonter au début de la carte
    const list = document.getElementById('carte-liste')
    if (list && list.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + list.getBoundingClientRect().top - 150, behavior: 'smooth' })
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = menu.findIndex((c) => c.id === activeId)
    if (e.key === 'ArrowRight') select(menu[(i + 1) % menu.length].id, true)
    if (e.key === 'ArrowLeft') select(menu[(i - 1 + menu.length) % menu.length].id, true)
  }

  return (
    <section ref={sectionRef} id="carte" className="on-light section-pad bg-ivory" aria-labelledby="carte-titre">
      <div className="container-lux">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            kicker={t('La carte', 'The menu')}
            title={
              <span id="carte-titre">
                {t('Une carte courte, ', 'A short menu, ')}
                <em className="italic text-accent">{t('au fil des saisons.', 'that follows the seasons.')}</em>
              </span>
            }
            className="lg:col-span-7"
          />
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-ink/65">
              {t(
                'Prix nets en francs CFA, service compris. Une allergie, un régime particulier ? Dites-le-nous : la cuisine s’adapte.',
                'Net prices in CFA francs, service included. An allergy or special diet? Just tell us: the kitchen will adapt.',
              )}
            </p>
          </Reveal>
        </div>

        {site.order.enabled && (
          <Reveal delay={0.2}>
            <div className="mt-12 flex items-start gap-4 border border-accent/25 bg-paper/60 p-5 sm:items-center sm:p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-ivory">
                <ShoppingBag className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <p className="text-[15px] leading-relaxed text-ink/75">
                <strong className="font-medium text-ink">{t('Pré-commandez, gagnez du temps.', 'Pre-order and skip the wait.')}</strong>{' '}
                {t(
                  'Ajoutez vos plats, choisissez sur place ou à emporter et l’heure, puis envoyez la commande sur WhatsApp : elle est prête à votre arrivée.',
                  'Add your dishes, choose dine-in or takeaway and a time, then send your order on WhatsApp: it will be ready when you arrive.',
                )}
              </p>
            </div>
          </Reveal>
        )}
      </div>

      {/* Onglets des catégories */}
      <div className="sticky top-[72px] z-30 mt-16 border-y border-ink/10 bg-ivory/92 backdrop-blur-xl lg:top-20">
        <div className="container-lux">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label={t('Catégories de la carte', 'Menu categories')}
            onKeyDown={onKeyDown}
            className="no-scrollbar -mx-2 flex snap-x gap-1 overflow-x-auto"
          >
            {menu.map((c) => {
              const selected = c.id === active.id
              return (
                <button
                  key={c.id}
                  data-tab={c.id}
                  role="tab"
                  type="button"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="carte-liste"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(c.id)}
                  className={cn(
                    'relative shrink-0 cursor-pointer snap-start px-4 py-5 text-[15px] tracking-wide transition-colors duration-300',
                    selected ? 'text-ink' : 'text-ink/70 hover:text-ink',
                  )}
                >
                  {tx(c.label)}
                  <span className="ml-1.5 align-super text-[10px] text-ink/60">{c.items.length}</span>
                  {selected && (
                    <motion.span
                      layoutId="menu-underline"
                      className="absolute inset-x-4 bottom-0 h-[2px] bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="container-lux">
        <div id="carte-liste" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="min-h-[420px] pt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <h3 className="text-[2.6rem] leading-none">{tx(active.label)}</h3>
                  <p className="mt-4 max-w-xs font-display text-xl italic leading-snug text-ink/60">{tx(active.intro)}</p>
                </div>
                <div className="grid gap-x-14 divide-y divide-ink/10 md:grid-cols-2 md:divide-y-0 lg:col-span-9">
                  {active.items.map((item) => (
                    <div key={item.id} className="md:border-b md:border-ink/10">
                      <Dish item={item} />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ink/10 pt-10 sm:flex-row sm:items-center">
          <p className="max-w-xl font-display text-2xl leading-snug">
            {t('Envie de goûter ? Les tables du week-end partent vite.', 'Hungry yet? Weekend tables go fast.')}
          </p>
          <LinkButton href="#reserver" variant="dark" arrow>
            {t('Réserver une table', 'Book a table')}
          </LinkButton>
        </Reveal>
      </div>
    </section>
  )
}
