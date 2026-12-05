import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { story } from '../content/story'
import { Reveal, SectionTitle, SmartImage, WaveLine } from '../components/ui'
import { useI18n } from '../i18n'

export function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { t, tx } = useI18n()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ySlow = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40])
  const yFast = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -100])

  return (
    <section id="histoire" className="on-light section-pad relative bg-ivory" aria-labelledby="histoire-titre">
      <div className="container-lux">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Texte */}
          <div className="lg:col-span-5 lg:pt-10">
            <SectionTitle kicker={t('Notre histoire', 'Our story')} title={<span id="histoire-titre">{tx(story.title)}</span>} />
            <Reveal delay={0.15}>
              <p className="mt-10 font-display text-[1.65rem] leading-snug text-ink/90">{tx(story.lead)}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[34rem] text-ink/70">{tx(story.body)}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <figure className="mt-12 border-l border-accent/40 pl-6">
                <blockquote className="font-display text-2xl italic leading-snug text-accent">{t('« ', '“')}{tx(story.chef.quote)}{t(' »', '”')}</blockquote>
                <figcaption className="mt-4 text-sm text-ink/60">
                  <span className="font-medium text-ink">{story.chef.name}</span> — {tx(story.chef.role)}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Composition photographique asymétrique */}
          <div ref={ref} className="relative lg:col-span-6 lg:col-start-7">
            <motion.div style={{ y: ySlow }}>
              <Reveal>
                <SmartImage
                  src={story.images.main.src}
                  alt={tx(story.images.main.alt)}
                  className="ml-auto aspect-[4/5] w-[82%] sm:w-[72%]"
                />
              </Reveal>
            </motion.div>
            <motion.div style={{ y: yFast }} className="absolute bottom-[-6%] left-0 w-[52%] sm:w-[44%]">
              <Reveal delay={0.15}>
                <SmartImage
                  src={story.images.secondary.src}
                  alt={tx(story.images.secondary.alt)}
                  className="aspect-square w-full shadow-[0_30px_60px_-20px_rgba(21,21,21,0.35)] ring-8 ring-ivory"
                />
              </Reveal>
            </motion.div>
          </div>
        </div>

        {/* Les quatre piliers */}
        <div className="mt-28 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-40 lg:grid-cols-4">
          {story.pillars.map((p, i) => (
            <Reveal key={tx(p.title)} delay={i * 0.08} as="article" className="group">
              <div className="flex items-center gap-3 text-accent">
                <WaveLine className="w-10" />
              </div>
              <h3 className="mt-5 text-[1.9rem] leading-tight">{tx(p.title)}</h3>
              <p className="mt-3 text-[15.5px] text-ink/65">{tx(p.text)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
