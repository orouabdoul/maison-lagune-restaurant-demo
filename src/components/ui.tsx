import { motion, useReducedMotion } from 'motion/react'
import { ImageOff, ArrowRight } from 'lucide-react'
import { useState, type ReactNode, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react'
import { asset, cn } from '../lib/utils'
import type { SocialNetwork } from '../types'

/* ------------------------------ Reveal ------------------------------ */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article' | 'p' | 'span'
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

/* ------------------------------ SmartImage ------------------------------
 * Chargement progressif, fondu à l'apparition et repli élégant si une image manque :
 * jamais d'icône d'image cassée. */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  sizes,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
  sizes?: string
}) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading')
  return (
    <div className={cn('relative overflow-hidden bg-sand/30', className)}>
      {state !== 'error' ? (
        <img
          src={asset(src)}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0 && state === 'loading') setState('loaded')
          }}
          className={cn(
            'h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-lux',
            state === 'loaded' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sand/60 to-ivory text-ink/40">
          <ImageOff aria-hidden className="size-6" strokeWidth={1.25} />
          <span className="sr-only">{alt}</span>
        </div>
      )}
    </div>
  )
}

/* ------------------------------ Boutons ------------------------------ */
type Variant = 'accent' | 'light' | 'dark' | 'outline-light' | 'outline-dark'

const base =
  'group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-7 py-3 text-[15px] font-medium tracking-wide transition-colors duration-500 ease-lux isolate whitespace-nowrap'

const variants: Record<Variant, { cls: string; fill: string }> = {
  accent: { cls: 'bg-accent text-ivory hover:text-ink', fill: 'bg-sand' },
  light: { cls: 'bg-ivory text-ink hover:text-ivory', fill: 'bg-accent' },
  dark: { cls: 'bg-ink text-ivory hover:text-ink', fill: 'bg-sand' },
  'outline-light': { cls: 'border border-ivory/40 text-ivory hover:text-ink hover:border-ivory', fill: 'bg-ivory' },
  'outline-dark': { cls: 'border border-ink/25 text-ink hover:text-ivory hover:border-ink', fill: 'bg-ink' },
}

function ButtonInner({ variant, children, arrow }: { variant: Variant; children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-lux group-hover:scale-x-100 group-focus-visible:scale-x-100',
          variants[variant].fill,
        )}
      />
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-lux group-hover:translate-x-1" strokeWidth={1.5} />
      )}
    </>
  )
}

export function LinkButton({
  variant = 'accent',
  arrow,
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; arrow?: boolean }) {
  const external = props.href?.startsWith('http')
  return (
    <a
      {...props}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(base, variants[variant].cls, className)}
    >
      <ButtonInner variant={variant} arrow={arrow}>
        {children}
      </ButtonInner>
    </a>
  )
}

export function Button({
  variant = 'accent',
  arrow,
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button {...props} className={cn(base, variants[variant].cls, 'cursor-pointer disabled:opacity-60', className)}>
      <ButtonInner variant={variant} arrow={arrow}>
        {children}
      </ButtonInner>
    </button>
  )
}

/* ------------------------------ Motifs ------------------------------ */
/** Le fil de la lagune : ligne ondulée fine, motif signature du site. */
export function WaveLine({ className, animate = true }: { className?: string; animate?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 240 16" fill="none" aria-hidden className={cn('h-3 w-40', className)} preserveAspectRatio="none">
      <motion.path
        d="M0 8 C 20 0, 40 0, 60 8 S 100 16, 120 8 S 160 0, 180 8 S 220 16, 240 8"
        stroke="currentColor"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
        initial={animate && !reduce ? { pathLength: 0 } : false}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

export function SectionTitle({
  kicker,
  title,
  className,
  tone = 'dark',
  align = 'left',
}: {
  kicker: string
  title: ReactNode
  className?: string
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <div className={cn('flex items-center gap-4', align === 'center' && 'justify-center', tone === 'dark' ? 'text-accent' : 'text-sand')}>
          <span className="kicker">{kicker}</span>
          <WaveLine className="w-16" />
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={cn('mt-5 text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02]', tone === 'dark' ? 'text-ink' : 'text-ivory')}>{title}</h2>
      </Reveal>
    </div>
  )
}

/* ------------------------------ Logo ------------------------------ */
export function Logo({ name, className }: { name: string; className?: string }) {
  const [first, ...rest] = name.split(' ')
  return (
    <span className={cn('inline-flex items-center gap-2.5 whitespace-nowrap font-display leading-none', className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="size-8 shrink-0">
        <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M6 17c3-3 5-3 7.5 0s4.5 3 7.5 0 4-2 5-1" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M8 21.5c2.5-2 4.5-2 6.5 0s4 2 6.5 0 3.3-1.4 4.2-.8" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      </svg>
      <span className="text-[1.55rem] tracking-tight">
        {first} <em className="italic">{rest.join(' ')}</em>
      </span>
    </span>
  )
}

/* ------------------------------ Icônes réseaux ------------------------------ */
export function SocialIcon({ network, className }: { network: SocialNetwork; className?: string }) {
  const common = { className: cn('size-[18px]', className), 'aria-hidden': true, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 } as const
  switch (network) {
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.6-3.5 3.8V11H8v3.4h2.5V21h3.4v-6.6h2.5l.6-3.4h-3.1V9.2c0-.4.3-.7.7-.7Z" strokeLinejoin="round" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg {...common}>
          <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6" strokeLinecap="round" />
        </svg>
      )
    case 'tripadvisor':
      return (
        <svg {...common}>
          <circle cx="7" cy="13" r="3.5" />
          <circle cx="17" cy="13" r="3.5" />
          <path d="M3 9h18M12 9c-1.5-2-6-2.5-9 0M12 9c1.5-2 6-2.5 9 0" />
        </svg>
      )
  }
}

/** Icône WhatsApp (marque absente de Lucide) */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn('size-5', className)} fill="currentColor">
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1c0 1.2.9 2.4 1 2.6.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z" />
    </svg>
  )
}
