import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Check, ShoppingBag, X } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { site } from '../config/site'
import { useI18n } from '../i18n'
import { pick } from '../lib/text'
import { cn, formatPrice, formatShortDate, nextOrderSlots, prettyTime, reviewWriteLink, whatsappLink } from '../lib/utils'
import { useOrder } from '../order'
import { AddToOrder } from './OrderControls'
import { SmartImage, WhatsAppIcon } from './ui'

type Mode = 'dine-in' | 'takeaway'

const inputCls =
  'w-full border-0 border-b border-ink/20 bg-transparent px-0 py-2.5 text-base text-ink placeholder:text-ink/35 transition-[border-color,box-shadow] duration-300 focus:border-accent focus:shadow-[0_1px_0_0_var(--accent)] focus:outline-none'

/** Barre « Ma commande » en bas d'écran + panneau de récapitulatif envoyé sur WhatsApp. */
export function OrderPanel() {
  const order = useOrder()
  const { lang, t, tx } = useI18n()
  const uid = useId()
  const [mode, setMode] = useState<Mode>(site.order.modes[0] ?? 'takeaway')
  const [rawTime, setTime] = useState('')
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [tried, setTried] = useState(false)
  /** Message envoyé : le panier est vidé, on garde le message pour pouvoir rouvrir WhatsApp */
  const [sentMessage, setSentMessage] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const barRef = useRef<HTMLButtonElement>(null)

  // Créneaux recalculés à chaque ouverture du panneau
  const visible = order.isOpen || sentMessage !== null
  const slots = useMemo(() => (visible ? nextOrderSlots() : null), [visible])
  const closePanel = () => {
    order.close()
    setSentMessage(null)
  }

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    setTimeout(() => closeRef.current?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        order.close()
        setSentMessage(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [visible]) // eslint-disable-line react-hooks/exhaustive-deps

  // Une heure qui n'est plus proposée (créneau passé) est ignorée
  const time = slots && slots.groups.some((g) => g.slots.includes(rawTime)) ? rawTime : ''
  const isSent = sentMessage !== null

  if (!site.order.enabled) return null

  const dayLabel = slots
    ? slots.isToday
      ? t('aujourd’hui', 'today')
      : slots.isTomorrow
        ? t('demain', 'tomorrow')
        : formatShortDate(slots.isoDate, lang)
    : ''

  const errors = {
    name: name.trim().length < 2 ? t('Indiquez votre nom.', 'Please enter your name.') : '',
    time: !time ? t('Choisissez une heure.', 'Please choose a time.') : '',
  }
  const valid = !errors.name && !errors.time && order.count > 0

  const modeLabel = (m: Mode) =>
    m === 'dine-in' ? t('Sur place', 'Dine in') : t('À emporter', 'Takeaway')
  const timeLabel = mode === 'dine-in' ? t('Heure d’arrivée', 'Arrival time') : t('Heure de retrait', 'Pick-up time')

  const buildMessage = () => {
    const c = lang === 'en' ? ':' : ' :'
    const items = order.lines.map(({ item, qty }) => {
      const local = pick(item.name, lang)
      const fr = pick(item.name, 'fr')
      const label = lang === 'en' && local !== fr ? `${local} (${fr})` : local
      return `• ${qty} × ${label} — ${formatPrice(qty * item.price, lang)}`
    })
    const lines = [
      t(`Bonjour ${site.name}, je souhaite passer une pré-commande.`, `Hello ${site.name}, I would like to place a pre-order.`),
      '',
      ...items,
      `${t('Total', 'Total')}${c} ${formatPrice(order.total, lang)}`,
      '',
      `• ${t('Mode', 'Type')}${c} ${modeLabel(mode)}`,
      `• ${timeLabel}${c} ${dayLabel} ${t('à', 'at')} ${prettyTime(time, lang)}`,
      `• ${t('Nom', 'Name')}${c} ${name.trim()}`,
      note.trim() ? `• ${t('Remarque', 'Note')}${c} ${note.trim()}` : '',
      '',
      t('Merci de me confirmer la commande.', 'Please confirm my order.'),
    ]
    return lines.filter((l, i) => l !== '' || (i > 0 && lines[i - 1] !== '')).join('\n')
  }

  return (
    <>
      {/* Barre flottante */}
      <AnimatePresence>
        {order.count > 0 && !visible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:bottom-6 sm:left-auto sm:right-6 sm:px-0 sm:pb-0"
          >
            <button
              ref={barRef}
              type="button"
              onClick={order.open}
              className="flex w-full cursor-pointer items-center justify-between gap-4 bg-ink px-5 py-4 text-left text-ivory shadow-[0_20px_50px_-15px_rgba(21,21,21,0.7)] ring-1 ring-ivory/10 sm:w-[24rem]"
            >
              <span className="flex items-center gap-3">
                <span className="relative">
                  <ShoppingBag className="size-6" strokeWidth={1.25} aria-hidden />
                  <span className="absolute -right-2 -top-2 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-semibold tabular-nums">
                    {order.count}
                  </span>
                </span>
                <span>
                  <span className="block text-[15px] font-medium">{t('Ma pré-commande', 'My pre-order')}</span>
                  <span className="block text-[13px] tabular-nums text-ivory/65">{formatPrice(order.total, lang)}</span>
                </span>
              </span>
              <span className="text-[14px] font-medium text-sand">{t('Voir & envoyer →', 'Review & send →')}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Panneau */}
      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed inset-0 z-[80] flex justify-end bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && closePanel()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${uid}-title`}
              className="on-light flex h-full w-full max-w-md flex-col bg-ivory text-ink shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
                <h2 id={`${uid}-title`} className="text-[1.9rem] leading-none">
                  {t('Votre pré-commande', 'Your pre-order')}
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closePanel}
                  aria-label={t('Fermer', 'Close')}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/15 hover:border-ink"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {isSent ? (
                  <div role="status">
                    <span className="grid size-12 place-items-center rounded-full bg-accent text-ivory">
                      <Check className="size-5" strokeWidth={2} aria-hidden />
                    </span>
                    <p className="mt-5 font-display text-[1.9rem] leading-tight">
                      {t('Merci ! Votre commande est prête à partir.', 'Thank you! Your order is ready to go.')}
                    </p>
                    <p className="mt-3 text-ink/65">
                      {t(
                        'Appuyez sur « Envoyer » dans WhatsApp : le restaurant vous confirme la commande et l’heure par retour de message. Votre panier a été vidé.',
                        'Tap “Send” in WhatsApp: the restaurant will reply to confirm your order and time. Your basket has been cleared.',
                      )}
                    </p>
                    <div className="mt-8 flex flex-col gap-3">
                      <a
                        href={whatsappLink(sentMessage ?? '')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 border border-ink/25 px-6 text-[15px] hover:border-ink"
                      >
                        <WhatsAppIcon className="size-5" /> {t('WhatsApp ne s’est pas ouvert ? Réessayer', 'WhatsApp didn’t open? Try again')}
                      </a>
                      <button
                        type="button"
                        onClick={closePanel}
                        className="min-h-12 cursor-pointer bg-ink px-6 text-[15px] text-ivory transition-colors hover:bg-accent"
                      >
                        {t('Terminé', 'Done')}
                      </button>
                    </div>
                    {reviewWriteLink() && (
                      <p className="mt-8 border-t border-ink/10 pt-6 text-[14px] text-ink/60">
                        {t('Après votre repas, un avis Google nous aide énormément. ', 'After your meal, a Google review helps us a lot. ')}
                        <a href={reviewWriteLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-4">
                          {t('Laisser un avis', 'Leave a review')}
                        </a>
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    <ul className="divide-y divide-ink/10">
                      {order.lines.map(({ item, qty }) => (
                        <li key={item.id} className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 py-4">
                          <SmartImage src={item.image} alt="" className="aspect-square w-full" />
                          <div className="min-w-0">
                            <div className="flex items-baseline justify-between gap-3">
                              <p className="font-display text-[1.2rem] leading-tight">{tx(item.name)}</p>
                              <p className="shrink-0 text-[14px] font-medium tabular-nums text-accent">{formatPrice(qty * item.price, lang)}</p>
                            </div>
                            <div className="mt-2 flex items-center justify-between gap-3">
                              <span className="text-[13px] tabular-nums text-ink/50">
                                {formatPrice(item.price, lang)} {t('l’unité', 'each')}
                              </span>
                              <AddToOrder id={item.id} name={tx(item.name)} />
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-2 flex items-baseline justify-between border-t border-ink/15 pt-4">
                      <span className="text-[15px] text-ink/65">{t('Total', 'Total')}</span>
                      <span className="font-display text-[1.8rem] tabular-nums">{formatPrice(order.total, lang)}</span>
                    </div>

                    {slots ? (
                      <div className="mt-8 space-y-7">
                        {site.order.modes.length > 1 && (
                          <fieldset>
                            <legend className="text-[13px] font-medium tracking-wide text-ink/60">
                              {t('Comment souhaitez-vous manger ?', 'How would you like it?')}
                            </legend>
                            <div className="mt-3 grid grid-cols-2 gap-2">
                              {site.order.modes.map((m) => (
                                <button
                                  key={m}
                                  type="button"
                                  aria-pressed={mode === m}
                                  onClick={() => setMode(m)}
                                  className={cn(
                                    'min-h-12 cursor-pointer border text-[15px] transition-colors',
                                    mode === m ? 'border-accent bg-accent text-ivory' : 'border-ink/15 hover:border-ink/50',
                                  )}
                                >
                                  {modeLabel(m)}
                                </button>
                              ))}
                            </div>
                          </fieldset>
                        )}

                        <div>
                          <label htmlFor={`${uid}-time`} className="block text-[13px] font-medium tracking-wide text-ink/60">
                            {timeLabel} · <span className="font-normal first-letter:uppercase">{dayLabel}</span>
                          </label>
                          <select
                            id={`${uid}-time`}
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            aria-invalid={tried && !!errors.time}
                            className={cn(inputCls, 'min-h-[48px] cursor-pointer')}
                          >
                            <option value="">{t('Sélectionner', 'Select')}</option>
                            {slots.groups.map((g) => (
                              <optgroup key={pick(g.service, 'fr')} label={tx(g.service)}>
                                {g.slots.map((s) => (
                                  <option key={s} value={s}>
                                    {prettyTime(s, lang)}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                          {tried && errors.time && <FieldError text={errors.time} />}
                        </div>

                        <div>
                          <label htmlFor={`${uid}-name`} className="block text-[13px] font-medium tracking-wide text-ink/60">
                            {t('Votre nom', 'Your name')}
                          </label>
                          <input
                            id={`${uid}-name`}
                            type="text"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            aria-invalid={tried && !!errors.name}
                            className={inputCls}
                            placeholder={t('Ex. Aïcha Adjovi', 'e.g. Aïcha Adjovi')}
                          />
                          {tried && errors.name && <FieldError text={errors.name} />}
                        </div>

                        <div>
                          <label htmlFor={`${uid}-note`} className="block text-[13px] font-medium tracking-wide text-ink/60">
                            {t('Remarque (facultatif)', 'Note (optional)')}
                          </label>
                          <textarea
                            id={`${uid}-note`}
                            rows={2}
                            maxLength={300}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className={cn(inputCls, 'resize-none')}
                            placeholder={t('Allergie, cuisson, sans piment…', 'Allergy, cooking preference, no chilli…')}
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="mt-8 bg-sand/30 p-4 text-[15px] text-ink/75">
                        {t(
                          'La pré-commande est fermée pour le moment. Écrivez-nous sur WhatsApp, nous vous répondons dès l’ouverture.',
                          'Pre-ordering is closed right now. Message us on WhatsApp and we will reply as soon as we open.',
                        )}
                      </p>
                    )}
                  </>
                )}
              </div>

              {!isSent && (
                <div className="border-t border-ink/10 px-6 py-5">
                  <a
                    href={slots && valid ? whatsappLink(buildMessage()) : whatsappLink(t(`Bonjour ${site.name}, `, `Hello ${site.name}, `))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!slots) return
                      setTried(true)
                      if (!valid) {
                        e.preventDefault()
                        return
                      }
                      // Le lien ouvre WhatsApp avec le message déjà calculé ; on vide ensuite le panier
                      setSentMessage(buildMessage())
                      order.clear()
                      setTried(false)
                      setTime('')
                      setNote('')
                    }}
                    className="flex min-h-14 w-full items-center justify-center gap-2.5 bg-[#1f7a4d] px-6 text-[16px] font-medium text-ivory transition-colors hover:bg-[#186540]"
                  >
                    <WhatsAppIcon className="size-5" />
                    {slots ? t('Envoyer ma commande sur WhatsApp', 'Send my order on WhatsApp') : t('Écrire sur WhatsApp', 'Message us on WhatsApp')}
                  </a>
                  <p className="mt-3 text-center text-[12.5px] text-ink/50">
                    {t(
                      'Aucun paiement en ligne : vous réglez au restaurant. La commande est confirmée par message.',
                      'No online payment: you pay at the restaurant. Your order is confirmed by message.',
                    )}
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function FieldError({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-1.5 pt-2 text-[13px] text-accent">
      <AlertCircle className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden /> {text}
    </p>
  )
}
