import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery, galleryFilters } from '../content/experience'
import { asset, cn } from '../lib/utils'
import { Reveal, SectionTitle, SmartImage } from '../components/ui'
import type { GalleryImage } from '../types'
import { useI18n } from '../i18n'

function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: GalleryImage[]
  index: number
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const { t, tx } = useI18n()
  const [direction, setDirection] = useState(0)
  const image = images[index]

  const go = useCallback(
    (delta: number) => {
      setDirection(delta)
      onIndex((index + delta + images.length) % images.length)
    },
    [index, images.length, onIndex],
  )

  useEffect(() => {
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t(`Photo ${index + 1} sur ${images.length} : ${tx(image.caption)}`, `Photo ${index + 1} of ${images.length}: ${tx(image.caption)}`)}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/96 text-ivory backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="container-lux flex h-20 shrink-0 items-center justify-between">
        <span className="text-sm tabular-nums text-ivory/60">
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="grid size-12 cursor-pointer place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-ink"
          aria-label={t('Fermer la galerie', 'Close gallery')}
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.img
            key={image.src}
            src={asset(image.src)}
            alt={tx(image.alt)}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1)
              else if (info.offset.x > 70) go(-1)
            }}
            className="max-h-full max-w-full cursor-grab select-none object-contain active:cursor-grabbing"
            draggable={false}
          />
        </AnimatePresence>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t('Photo précédente', 'Previous photo')}
          className="absolute left-3 top-1/2 hidden size-14 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-ink sm:grid lg:left-8"
        >
          <ChevronLeft className="size-6" strokeWidth={1.25} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t('Photo suivante', 'Next photo')}
          className="absolute right-3 top-1/2 hidden size-14 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-ink sm:grid lg:right-8"
        >
          <ChevronRight className="size-6" strokeWidth={1.25} />
        </button>
      </div>

      <div className="container-lux flex shrink-0 items-center justify-between gap-4 py-6">
        <p className="font-display text-2xl italic">{tx(image.caption)}</p>
        <div className="flex gap-2 sm:hidden">
          <button type="button" onClick={() => go(-1)} aria-label={t('Photo précédente', 'Previous photo')} className="grid size-12 place-items-center rounded-full border border-ivory/20">
            <ChevronLeft className="size-5" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={t('Photo suivante', 'Next photo')} className="grid size-12 place-items-center rounded-full border border-ivory/20">
            <ChevronRight className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export function Gallery() {
  const { t, tx } = useI18n()
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]['id']>('tout')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)
  const images = filter === 'tout' ? gallery : gallery.filter((g) => g.category === filter)

  const close = useCallback(() => {
    setOpenIndex(null)
    setTimeout(() => lastTrigger.current?.focus(), 50)
  }, [])

  return (
    <section id="galerie" className="section-pad bg-ink text-ivory" aria-labelledby="galerie-titre">
      <div className="container-lux">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            tone="light"
            kicker={t('Galerie', 'Gallery')}
            title={
              <span id="galerie-titre">
                {t('Avant de venir, ', 'Before you come, ')}
                <em className="italic text-sand">{t('entrez.', 'step inside.')}</em>
              </span>
            }
          />
          <Reveal delay={0.1}>
            <div role="group" aria-label={t('Filtrer les photos', 'Filter photos')} className="flex flex-wrap gap-x-1 gap-y-2">
              {galleryFilters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'min-h-11 cursor-pointer rounded-full border px-4 text-sm transition-colors duration-300',
                    filter === f.id ? 'border-sand bg-sand text-ink' : 'border-ivory/15 text-ivory/70 hover:border-ivory/50 hover:text-ivory',
                  )}
                >
                  {tx(f.label)}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.ul
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 columns-2 gap-3 sm:gap-4 lg:columns-3"
        >
            {images.map((img, i) => (
              <li key={img.src} className="mb-3 break-inside-avoid sm:mb-4">
                <button
                  type="button"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget
                    setOpenIndex(i)
                  }}
                  className="group relative block w-full cursor-zoom-in overflow-hidden text-left"
                  aria-label={t(`Agrandir : ${tx(img.caption)}`, `Enlarge: ${tx(img.caption)}`)}
                >
                  <SmartImage
                    src={img.src}
                    alt={tx(img.alt)}
                    className={cn(i % 5 === 0 ? 'aspect-[3/4]' : i % 3 === 0 ? 'aspect-square' : 'aspect-[4/3]')}
                    imgClassName="group-hover:scale-[1.06]"
                  />
                  <span className="pointer-events-none absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="font-display text-lg italic leading-tight sm:text-xl">{tx(img.caption)}</span>
                    <Expand className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
                  </span>
                </button>
              </li>
            ))}
        </motion.ul>
      </div>

      <AnimatePresence>
        {openIndex !== null && images[openIndex] && (
          <Lightbox images={images} index={openIndex} onClose={close} onIndex={setOpenIndex} />
        )}
      </AnimatePresence>
    </section>
  )
}
