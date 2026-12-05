import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '../config/site'
import { signatureDishes } from '../content/menu'
import { getOpenStatus } from '../lib/utils'
import { LinkButton, SmartImage } from '../components/ui'
import { HeroBackground, HeroControls, useHeroMotion } from '../components/HeroBackground'
import { useI18n } from '../i18n'

const ease = [0.22, 1, 0.36, 1] as const

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={reduce ? { opacity: 0 } : { y: '105%' }}
        animate={reduce ? { opacity: 1 } : { y: '0%' }}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const { lang, t, tx } = useI18n()
  const heroMotion = useHeroMotion(ref)
  const [now, setNow] = useState(() => Date.now())
  const status = getOpenStatus(lang, new Date(now))
  const tonight = signatureDishes[signatureDishes.length - 1]

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(timer)
  }, [])

  const [titleA, titleB] = tx(site.slogan).split(', ')

  return (
    <section ref={ref} id="accueil" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-ivory">
      {/* Fond animé : diaporama cinématographique ou vidéo (voir site.hero) */}
      <motion.div className="absolute inset-x-0 top-0 -z-10 h-[118%]" style={{ y: imgY }}>
        {/* Pas de fondu d'entrée : la photo s'affiche immédiatement (vitesse perçue sur mobile) */}
        <HeroBackground state={heroMotion} />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/25 to-transparent" />

      <HeroControls state={heroMotion} />

      <motion.div style={{ opacity: contentOpacity }} className="container-lux relative flex flex-1 flex-col justify-end pb-14 pt-32 sm:pb-20 lg:pb-24">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              className="flex items-center gap-3 text-sm tracking-wide text-sand"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <span className="font-display text-lg italic">{tx(site.tagline)}</span>
              <span aria-hidden className="h-px w-10 bg-sand/60" />
              <span>{site.contact.address.city}</span>
            </motion.p>

            <h1 className="mt-6 text-[clamp(3.4rem,9.4vw,8.6rem)] leading-[0.94]">
              <Line key={`a-${lang}`} delay={0.35}>{titleB ? `${titleA},` : titleA}</Line>
              {titleB && (
                <Line key={`b-${lang}`} delay={0.5}>
                  <em className="italic text-sand">{titleB}</em>
                </Line>
              )}
            </h1>

            <motion.p
              className="mt-8 max-w-[34rem] text-[17px] leading-relaxed text-ivory/80"
              // Visible dès le premier affichage (c'est le plus grand texte à l'écran sur mobile) : léger glissement seulement
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 0.9, ease }}
            >
              {tx(site.heroIntro)}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease }}
            >
              <LinkButton href="#reserver" variant="accent" arrow>
                {t('Réserver une table', 'Book a table')}
              </LinkButton>
              <LinkButton href="#carte" variant="outline-light">
                {site.order.enabled ? t('Voir la carte & commander', 'See the menu & order') : t('Découvrir notre carte', 'Discover our menu')}
              </LinkButton>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ivory/75"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 1 }}
            >
              <a href="#contact" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <MapPin className="size-4 text-sand" strokeWidth={1.5} aria-hidden />
                {site.contact.address.district}, {site.contact.address.city}
              </a>
              <span className="inline-flex items-center gap-2.5" aria-live="polite">
                <span className="relative flex size-2">
                  {status.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-sand opacity-60" />}
                  <span className={`relative inline-flex size-2 rounded-full ${status.open ? 'bg-sand' : 'bg-ivory/40'}`} />
                </span>
                {status.label}
              </span>
            </motion.div>
          </div>

          {/* Encart éditorial : l'assiette du soir */}
          {tonight && (
            <motion.a
              href="#specialites"
              className="group hidden self-end lg:col-span-3 lg:col-start-10 lg:block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 1.2, ease }}
            >
              <SmartImage
                src={tonight.image}
                alt={tx(tonight.name)}
                className="aspect-[3/4] w-full"
                imgClassName="group-hover:scale-105"
                priority
              />
              <span className="mt-4 block text-xs uppercase tracking-[0.2em] text-sand">{t('Signature du chef', 'Chef’s signature')}</span>
              <span className="mt-1 block font-display text-2xl leading-tight">{tx(tonight.name)}</span>
            </motion.a>
          )}
        </div>
      </motion.div>

      <motion.a
        href="#histoire"
        aria-label={t('Faire défiler vers notre histoire', 'Scroll to our story')}
        className="absolute bottom-8 right-[clamp(20px,5vw,56px)] hidden flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-ivory/60 sm:flex lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="[writing-mode:vertical-rl]">{t('Défiler', 'Scroll')}</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-sand" />
        </span>
      </motion.a>
    </section>
  )
}
