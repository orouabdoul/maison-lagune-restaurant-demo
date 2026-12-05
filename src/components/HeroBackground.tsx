import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { site } from '../config/site'
import { useI18n } from '../i18n'
import { asset, cn } from '../lib/utils'

/* ------------------------------------------------------------------
 * FOND ANIMÉ DE L'ACCUEIL
 * - Diaporama cinématographique : fondu enchaîné + lent zoom et panoramique
 *   différents pour chaque photo (effet « Ken Burns »), grain de pellicule,
 *   halo lumineux qui respire.
 * - Ou vraie vidéo (site.hero.video) : lecture muette en boucle.
 * - Bouton pause (accessibilité) ; image fixe si le visiteur a demandé
 *   moins d'animations ou active l'économie de données.
 * ------------------------------------------------------------------ */

/** Mouvements de caméra : zoom avant/arrière et glissements alternés. */
const moves = [
  { from: { scale: 1.04, x: '0%', y: '0%' }, to: { scale: 1.16, x: '-2.5%', y: '-1.5%' } },
  { from: { scale: 1.18, x: '2%', y: '0%' }, to: { scale: 1.06, x: '-1%', y: '1%' } },
  { from: { scale: 1.06, x: '-2%', y: '1.5%' }, to: { scale: 1.17, x: '1.5%', y: '-1%' } },
  { from: { scale: 1.16, x: '0%', y: '-2%' }, to: { scale: 1.05, x: '0%', y: '1.5%' } },
]

const FADE = 1.8

function saveData() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
  return Boolean(nav.connection?.saveData)
}

/** État partagé du fond animé (média + boutons de contrôle, rendus à des niveaux différents). */
export function useHeroMotion(inViewRef: RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion()
  const inView = useInView(inViewRef, { margin: '0px 0px -10% 0px' })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lite] = useState(saveData)
  const { slides, slideSeconds, video } = site.hero
  const animated = !reduce && !lite
  const useVideo = Boolean(video?.src) && animated
  const running = animated && !paused && inView

  // Diaporama : passe à la photo suivante tant que l'accueil est visible et non en pause
  useEffect(() => {
    if (useVideo || !running || slides.length < 2) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), slideSeconds * 1000)
    return () => clearTimeout(timer)
  }, [useVideo, running, index, slides.length, slideSeconds])

  // Précharge la photo suivante pour un fondu sans à-coup
  useEffect(() => {
    if (useVideo || slides.length < 2) return
    const next = new Image()
    next.src = asset(slides[(index + 1) % slides.length].src)
  }, [index, useVideo, slides])

  return { index, paused, setPaused, animated, useVideo, running }
}

type HeroMotion = ReturnType<typeof useHeroMotion>

export function HeroBackground({ state }: { state: HeroMotion }) {
  const { index, paused, animated, useVideo, running } = state
  const videoRef = useRef<HTMLVideoElement>(null)
  const { slides, slideSeconds, video } = site.hero

  // Vidéo : lecture / pause
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (running) v.play().catch(() => {})
    else v.pause()
  }, [running])

  const slide = slides[index] ?? slides[0]
  const move = moves[index % moves.length]

  return (
    <div className="absolute inset-0 overflow-hidden">
      {useVideo ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={asset(video!.src)}
          poster={video!.poster ? asset(video!.poster) : asset(slides[0].src)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
        />
      ) : animated ? (
        <AnimatePresence>
          <motion.img
            key={index}
            src={asset(slide.src)}
            alt=""
            fetchPriority={index === 0 ? 'high' : 'auto'}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
            style={{ objectPosition: slide.position ?? 'center' }}
            initial={{ opacity: index === 0 ? 1 : 0, ...move.from }}
            animate={
              paused
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    ...move.to,
                    transition: {
                      opacity: { duration: FADE, ease: 'easeInOut' },
                      default: { duration: slideSeconds + FADE * 2, ease: 'linear' },
                    },
                  }
            }
            exit={{ opacity: 0, transition: { duration: FADE, ease: 'easeInOut' } }}
          />
        </AnimatePresence>
      ) : (
        <img
          src={asset(slides[0].src)}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover"
          style={{ objectPosition: slides[0].position ?? 'center' }}
        />
      )}

      {animated && (
        <>
          {/* Halo chaud qui respire, comme une lumière de bougie */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -inset-[20%] bg-[radial-gradient(40%_35%_at_70%_40%,rgba(217,199,165,0.22),transparent_70%)] mix-blend-soft-light"
            animate={running ? { opacity: [0.5, 1, 0.5], x: ['0%', '-4%', '0%'] } : { opacity: 0.7 }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Grain de pellicule */}
          <div aria-hidden className="film-grain pointer-events-none absolute -inset-[10%] opacity-[0.07] mix-blend-overlay" />
        </>
      )}

    </div>
  )
}

/** Bouton pause + progression du diaporama (au-dessus des dégradés, donc cliquable). */
export function HeroControls({ state }: { state: HeroMotion }) {
  const { index, paused, setPaused, animated, useVideo } = state
  const { t } = useI18n()
  const { slides, slideSeconds } = site.hero
  return (
    <>
      {/* Indicateur de progression + pause (accessibilité : tout mouvement doit pouvoir être arrêté) */}
    {animated && (
      <div className="absolute bottom-3 left-[clamp(20px,5vw,56px)] z-10 flex items-center gap-4 sm:bottom-6 lg:bottom-auto lg:left-auto lg:right-[clamp(20px,5vw,56px)] lg:top-28">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t('Relancer l’animation', 'Play animation') : t('Mettre l’animation en pause', 'Pause animation')}
          aria-pressed={paused}
          className="grid size-9 cursor-pointer place-items-center rounded-full border border-ivory/30 text-ivory/80 backdrop-blur-sm transition-colors hover:border-ivory hover:text-ivory"
        >
          {paused ? <Play className="size-3.5 translate-x-px" strokeWidth={1.75} /> : <Pause className="size-3.5" strokeWidth={1.75} />}
        </button>
        {!useVideo && slides.length > 1 && (
          <div className="flex gap-1.5" aria-hidden>
            {slides.map((s, i) => (
              <span key={s.src} className="relative h-[2px] w-7 overflow-hidden bg-ivory/25">
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className={cn('absolute inset-y-0 left-0 bg-sand')}
                    initial={{ width: paused ? '100%' : '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: paused ? 0 : slideSeconds, ease: 'linear' }}
                  />
                )}
                {i < index && <span className="absolute inset-0 bg-ivory/60" />}
              </span>
            ))}
          </div>
        )}
      </div>
    )}
    </>
  )
}
