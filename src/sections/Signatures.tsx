import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { signatureDishes } from '../content/menu'
import { asset, cn, formatPrice } from '../lib/utils'
import { Reveal, SectionTitle, LinkButton } from '../components/ui'
import { AddToOrder } from '../components/OrderControls'
import { useI18n } from '../i18n'

type Dish = (typeof signatureDishes)[number]

function SignatureRow({ dish, index }: { dish: Dish; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.22, 1.14])
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '6%'])
  const reversed = index % 2 === 1
  const { lang, t, tx } = useI18n()

  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden',
          reversed ? 'lg:order-2 lg:col-span-6 lg:col-start-7' : 'lg:col-span-7',
          index === 1 ? 'aspect-[4/3]' : 'aspect-[4/5] sm:aspect-[5/4] lg:aspect-[6/7]',
        )}
      >
        <motion.img
          src={asset(dish.image)}
          alt={tx(dish.name)}
          loading="lazy"
          decoding="async"
          style={{ scale, y }}
          className="h-full w-full object-cover"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10" />
      </div>

      <div className={cn(reversed ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-4 lg:col-start-9')}>
        <Reveal>
          <p className="flex items-center gap-3 text-sm tracking-wide text-sand">
            <Sparkles className="size-4" strokeWidth={1.25} aria-hidden />
            {t('Signature', 'Signature')} · {tx(dish.category)}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">
            <em className="italic">{tx(dish.name)}</em>
          </h3>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-6 text-[17px] leading-relaxed text-ivory/75">{tx(dish.signature?.story)}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-4 text-[15px] text-ivory/50">{tx(dish.description)}</p>
        </Reveal>
        <Reveal delay={0.26}>
          <div className="mt-8 flex items-center gap-5">
            <span className="font-display text-3xl text-sand">{formatPrice(dish.price, lang)}</span>
            <span aria-hidden className="h-px flex-1 bg-ivory/15" />
            <AddToOrder id={dish.id} name={tx(dish.name)} tone="dark" />
          </div>
        </Reveal>
      </div>
    </article>
  )
}

export function Signatures() {
  const { t } = useI18n()
  if (signatureDishes.length === 0) return null
  return (
    <section id="specialites" className="section-pad relative bg-ink text-ivory" aria-labelledby="specialites-titre">
      <div className="container-lux">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionTitle
            tone="light"
            kicker={t('Nos spécialités', 'Our specialities')}
            title={
              <span id="specialites-titre">
                {t('Trois assiettes qui ', 'Three dishes that ')}
                <em className="italic text-sand">{t('racontent', 'tell the story')}</em>
                {t(' la maison.', ' of the house.')}
              </span>
            }
            className="lg:col-span-7"
          />
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-ivory/65">
              {t(
                'Celles que l’on vient goûter de l’autre bout de la ville, et que le chef ne retirera jamais de la carte.',
                'The ones people cross the city for, and that the chef will never take off the menu.',
              )}
            </p>
          </Reveal>
        </div>

        <div className="mt-20 space-y-28 lg:mt-28 lg:space-y-40">
          {signatureDishes.map((dish, i) => (
            <SignatureRow key={dish.id} dish={dish} index={i} />
          ))}
        </div>

        <Reveal className="mt-24 flex justify-center">
          <LinkButton href="#carte" variant="outline-light" arrow>
            {t('Voir toute la carte', 'See the full menu')}
          </LinkButton>
        </Reveal>
      </div>
    </section>
  )
}
