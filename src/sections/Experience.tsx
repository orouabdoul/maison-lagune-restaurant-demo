import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { experiences } from '../content/experience'
import { asset, cn } from '../lib/utils'
import { LinkButton, Reveal, SectionTitle, SmartImage } from '../components/ui'
import { useI18n } from '../i18n'

export function Experience() {
  const { t, tx } = useI18n()
  const [activeId, setActiveId] = useState(experiences[0]?.id)
  const active = experiences.find((e) => e.id === activeId) ?? experiences[0]

  return (
    <section id="experience" className="on-light section-pad bg-ivory" aria-labelledby="experience-titre">
      <div className="container-lux">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionTitle
              kicker={t('L’expérience', 'The experience')}
              title={
                <span id="experience-titre">
                  {t('Une soirée qui commence ', 'An evening that begins ')}
                  <em className="italic text-accent">{t('avant l’entrée.', 'before the first course.')}</em>
                </span>
              }
            />

            <ul className="mt-14 border-t border-ink/12">
              {experiences.map((exp) => {
                const open = exp.id === active.id
                return (
                  <li key={exp.id} className="border-b border-ink/12">
                    <button
                      type="button"
                      onClick={() => setActiveId(exp.id)}
                      onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setActiveId(exp.id)}
                      aria-expanded={open}
                      aria-controls={`exp-${exp.id}`}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                    >
                      <span>
                        <span className={cn('block text-sm transition-colors', open ? 'text-accent' : 'text-ink/65')}>{tx(exp.kicker)}</span>
                        <span
                          className={cn(
                            'mt-1 block font-display text-[2rem] leading-tight transition-[color,transform] duration-500 ease-lux sm:text-[2.4rem]',
                            open ? 'translate-x-2 text-ink' : 'text-ink/55 group-hover:text-ink',
                          )}
                        >
                          {tx(exp.title)}
                        </span>
                      </span>
                      <Plus
                        aria-hidden
                        strokeWidth={1.25}
                        className={cn('size-6 shrink-0 transition-transform duration-500 ease-lux', open ? 'rotate-45 text-accent' : 'text-ink/40')}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`exp-${exp.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 pl-2">
                            <SmartImage src={exp.image} alt={tx(exp.alt)} className="mb-6 aspect-[16/10] w-full lg:hidden" />
                            <p className="max-w-md text-ink/70">{tx(exp.text)}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>

            <Reveal className="mt-12 flex flex-wrap gap-3">
              <LinkButton href="#reserver" variant="accent" arrow>
                {t('Réserver une table', 'Book a table')}
              </LinkButton>
              <LinkButton href="#contact" variant="outline-dark">
                {t('Organiser un événement', 'Plan an event')}
              </LinkButton>
            </Reveal>
          </div>

          {/* Image collante qui change selon l'expérience survolée (grand écran) */}
          <div className="hidden lg:col-span-6 lg:col-start-7 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-sand/30">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={active.id}
                  src={asset(active.image)}
                  alt={tx(active.alt)}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-8 text-ivory">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.4 }}
                    className="font-display text-3xl italic"
                  >
                    {tx(active.title)}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
