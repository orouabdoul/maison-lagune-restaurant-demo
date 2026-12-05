import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Check, Mail, Minus, Phone, Plus, Users } from 'lucide-react'
import { useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { site } from '../config/site'
import {
  addDaysIso,
  cn,
  formatLongDate,
  hoursForDay,
  nowInRestaurant,
  prettyTime,
  slotsForDate,
  whatsappLink,
} from '../lib/utils'
import { Button, LinkButton, Reveal, SectionTitle, SmartImage, WhatsAppIcon } from '../components/ui'
import { useI18n } from '../i18n'
import { pick } from '../lib/text'
import type { Lang } from '../types'

type Form = {
  name: string
  phone: string
  email: string
  date: string
  time: string
  guests: number
  occasion: string
  message: string
}
type Errors = Partial<Record<keyof Form, string>>
type Status = 'idle' | 'sending' | 'ready' | 'sent' | 'error'

const occasions = [
  { id: 'diner', fr: 'Dîner', en: 'Dinner' },
  { id: 'anniversaire', fr: 'Anniversaire', en: 'Birthday' },
  { id: 'amoureux', fr: 'En amoureux', en: 'Romantic' },
  { id: 'affaires', fr: 'Affaires', en: 'Business' },
  { id: 'celebration', fr: 'Célébration', en: 'Celebration' },
]
const occasionLabel = (id: string, lang: Lang) => {
  const o = occasions.find((x) => x.id === id)
  return o ? o[lang] : ''
}
const fieldOrder: (keyof Form)[] = ['name', 'phone', 'email', 'date', 'time', 'guests']

type T = (fr: string, en: string) => string

function validate(f: Form, today: string, t: T): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = t('Indiquez votre nom complet.', 'Please enter your full name.')
  const digits = f.phone.replace(/\D/g, '')
  if (!f.phone.trim()) e.phone = t('Votre numéro nous permet de confirmer la table.', 'We need your number to confirm the table.')
  else if (digits.length < 8 || digits.length > 15 || /[^\d\s+().-]/.test(f.phone)) e.phone = t('Ce numéro ne semble pas valide.', 'This number does not look valid.')
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = t('Cette adresse e-mail ne semble pas valide.', 'This email address does not look valid.')
  if (!f.date) e.date = t('Choisissez une date.', 'Please choose a date.')
  else if (f.date < today) e.date = t('Cette date est déjà passée.', 'This date has already passed.')
  else if (f.date > addDaysIso(today, 90)) e.date = t('Les réservations ouvrent 90 jours à l’avance.', 'Bookings open 90 days in advance.')
  else if (slotsForDate(f.date).length === 0) {
    const [y, m, d] = f.date.split('-').map(Number)
    const day = hoursForDay(new Date(y, m - 1, d).getDay())
    e.date =
      day && day.services.length === 0
        ? t(`Nous sommes fermés le ${pick(day.label, 'fr').toLowerCase()}.`, `We are closed on ${pick(day.label, 'en')}s.`)
        : t('Plus de créneau disponible ce jour-là.', 'No more slots available that day.')
  }
  if (!e.date && !f.time) e.time = t('Choisissez une heure.', 'Please choose a time.')
  if (f.guests < 1 || f.guests > site.reservation.maxGuests)
    e.guests = t(`Entre 1 et ${site.reservation.maxGuests} personnes.`, `Between 1 and ${site.reservation.maxGuests} guests.`)
  return e
}

function buildMessage(f: Form, t: T, lang: Lang) {
  const c = lang === 'en' ? ':' : ' :'
  const lines = [
    `• ${t('Nom', 'Name')}${c} ${f.name.trim()}`,
    `• ${t('Date', 'Date')}${c} ${formatLongDate(f.date, lang)}`,
    `• ${t('Heure', 'Time')}${c} ${prettyTime(f.time, lang)}`,
    `• ${t('Personnes', 'Guests')}${c} ${f.guests}`,
    f.occasion ? `• ${t('Occasion', 'Occasion')}${c} ${occasionLabel(f.occasion, lang)}` : '',
    `• ${t('Téléphone', 'Phone')}${c} ${f.phone.trim()}`,
    f.email.trim() ? `• ${t('E-mail', 'Email')}${c} ${f.email.trim()}` : '',
    f.message.trim() ? `• ${t('Message', 'Message')}${c} ${f.message.trim()}` : '',
  ].filter(Boolean)
  return [t(`Bonjour ${site.name}, je souhaite réserver une table.`, `Hello ${site.name}, I would like to book a table.`), '', ...lines].join('\n')
}

const inputCls =
  'w-full border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink/35 transition-[border-color,box-shadow] duration-300 focus:border-accent focus:shadow-[0_1px_0_0_var(--accent)] focus:outline-none focus-visible:outline-none'

function Field({
  id,
  label,
  error,
  hint,
  children,
  className,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[13px] font-medium tracking-wide text-ink/60">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 overflow-hidden pt-2 text-[13px] text-accent"
          >
            <AlertCircle className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden /> {error}
          </motion.p>
        ) : hint ? (
          <p id={`${id}-hint`} className="pt-2 text-[13px] text-ink/45">
            {hint}
          </p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export function Reservation() {
  const uid = useId()
  const { lang, t, tx } = useI18n()
  const today = nowInRestaurant().isoDate
  const empty: Form = { name: '', phone: '', email: '', date: '', time: '', guests: 2, occasion: '', message: '' }
  const [form, setForm] = useState<Form>(empty)
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const errors = useMemo(() => validate(form, today, t), [form, today, t])
  const slots = useMemo(() => slotsForDate(form.date), [form.date])
  const show = (k: keyof Form) => (submitted || touched[k] ? errors[k] : undefined)
  const id = (k: string) => `${uid}-${k}`
  const describe = (k: keyof Form) => (show(k) ? `${id(k)}-err` : undefined)

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((f) => {
      const next = { ...f, [k]: v }
      if (k === 'date' && !slotsForDate(v as string).some((g) => g.slots.includes(f.time))) next.time = ''
      return next
    })
  const blur = (k: keyof Form) => () => setTouched((t) => ({ ...t, [k]: true }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const firstInvalid = fieldOrder.find((k) => errors[k])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstInvalid))}`)?.focus()
      return
    }
    if (site.reservation.endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(site.reservation.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, restaurant: site.name }),
        })
        setStatus(res.ok ? 'sent' : 'error')
      } catch {
        setStatus('error')
      }
    } else {
      setStatus('ready')
    }
    setTimeout(() => panelRef.current?.focus(), 80)
  }

  const reset = () => {
    setStatus('idle')
    setSubmitted(false)
  }

  const message = status !== 'idle' ? buildMessage(form, t, lang) : ''
  const mailHref = site.contact.email
    ? `mailto:${site.contact.email}?subject=${encodeURIComponent(`${t('Réservation', 'Booking')} — ${form.name.trim()}`)}&body=${encodeURIComponent(message)}`
    : ''
  const todayHours = hoursForDay(nowInRestaurant().day)

  return (
    <section id="reserver" className="section-pad relative overflow-hidden bg-ink text-ivory" aria-labelledby="reserver-titre">
      <div className="container-lux">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionTitle
              tone="light"
              kicker={t('Réservation', 'Booking')}
              title={
                <span id="reserver-titre">
                  {t('Votre table ', 'Your table ')}
                  <em className="italic text-sand">{t('vous attend.', 'is waiting.')}</em>
                </span>
              }
            />
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-md text-ivory/70">
                {t(
                  `Choisissez votre soirée : nous vous confirmons la table par message ou par téléphone. Pour un groupe de plus de ${site.reservation.maxGuests} personnes ou une privatisation, appelez-nous directement.`,
                  `Pick your evening and we will confirm your table by message or phone. For groups of more than ${site.reservation.maxGuests} or a private booking, please call us directly.`,
                )}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <dt className="text-sm text-sand">{t('Par téléphone', 'By phone')}</dt>
                  <dd className="mt-2">
                    <a href={`tel:${site.contact.phone}`} className="inline-flex items-center gap-2 font-display text-2xl hover:text-sand">
                      <Phone className="size-4" strokeWidth={1.5} aria-hidden />
                      {site.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-sand">{t('Par WhatsApp', 'On WhatsApp')}</dt>
                  <dd className="mt-2">
                    <a
                      href={whatsappLink(t(`Bonjour ${site.name}, je souhaite réserver une table.`, `Hello ${site.name}, I would like to book a table.`))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-display text-2xl hover:text-sand"
                    >
                      <WhatsAppIcon className="size-4" />
                      {t('Écrire au restaurant', 'Message the restaurant')}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
                  <dt className="text-sm text-sand">{t('Aujourd’hui', 'Today')}</dt>
                  <dd className="mt-2 text-ivory/80">
                    {todayHours && todayHours.services.length
                      ? todayHours.services.map((s) => `${tx(s.label)} ${prettyTime(s.open, lang)} – ${prettyTime(s.close, lang)}`).join(' · ')
                      : t('Fermé — réservez dès maintenant pour les prochains jours.', 'Closed today — book now for the coming days.')}
                  </dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={0.24} className="mt-14 hidden lg:block">
              <figure>
                <SmartImage src="/images/salle-bleue.webp" alt={t('Le salon bleu, tables dressées sous des suspensions dorées', 'The blue lounge, tables set under golden pendant lamps')} className="aspect-[4/3] w-full" />
                <figcaption className="mt-3 font-display text-lg italic text-ivory/55">{t('Le salon bleu, réservable pour vos dîners privés.', 'The blue lounge, available for private dinners.')}</figcaption>
              </figure>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            <div className="on-light relative bg-ivory p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-10 lg:p-12">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'idle' || status === 'sending' ? (
                  <motion.form
                    key="form"
                    ref={formRef}
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    aria-describedby={`${id('intro')}`}
                  >
                    <p id={id('intro')} className="font-display text-[1.75rem] leading-tight">
                      {t('Demande de réservation', 'Booking request')}
                    </p>
                    <p className="mt-1 text-sm text-ink/55">{t('Tous les champs sont requis, sauf mention contraire.', 'All fields are required unless marked optional.')}</p>

                    <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                      <Field id={id('name')} label={t('Nom complet', 'Full name')} error={show('name')} className="sm:col-span-2">
                        <input
                          id={id('name')}
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => set('name', e.target.value)}
                          onBlur={blur('name')}
                          aria-invalid={!!show('name')}
                          aria-describedby={describe('name')}
                          className={inputCls}
                          placeholder={t('Ex. Aïcha Adjovi', 'e.g. Aïcha Adjovi')}
                        />
                      </Field>
                      <Field id={id('phone')} label={t('Téléphone', 'Phone')} error={show('phone')}>
                        <input
                          id={id('phone')}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => set('phone', e.target.value)}
                          onBlur={blur('phone')}
                          aria-invalid={!!show('phone')}
                          aria-describedby={describe('phone')}
                          className={inputCls}
                          placeholder="+229 01 …"
                        />
                      </Field>
                      <Field id={id('email')} label={t('Adresse e-mail (facultatif)', 'Email (optional)')} error={show('email')}>
                        <input
                          id={id('email')}
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => set('email', e.target.value)}
                          onBlur={blur('email')}
                          aria-invalid={!!show('email')}
                          aria-describedby={describe('email')}
                          className={inputCls}
                          placeholder={t('vous@exemple.com', 'you@example.com')}
                        />
                      </Field>
                      <Field id={id('date')} label={t('Date', 'Date')} error={show('date')}>
                        <input
                          id={id('date')}
                          type="date"
                          min={today}
                          max={addDaysIso(today, 90)}
                          value={form.date}
                          onChange={(e) => {
                            set('date', e.target.value)
                            setTouched((t) => ({ ...t, date: true }))
                          }}
                          onBlur={blur('date')}
                          aria-invalid={!!show('date')}
                          aria-describedby={describe('date')}
                          className={cn(inputCls, 'min-h-[50px] [color-scheme:light]')}
                        />
                      </Field>
                      <Field
                        id={id('time')}
                        label={t('Heure', 'Time')}
                        error={show('time')}
                        hint={!form.date ? t('Choisissez d’abord une date.', 'Choose a date first.') : undefined}
                      >
                        <select
                          id={id('time')}
                          value={form.time}
                          disabled={!form.date || slots.length === 0}
                          onChange={(e) => set('time', e.target.value)}
                          onBlur={blur('time')}
                          aria-invalid={!!show('time')}
                          aria-describedby={describe('time') ?? (!form.date ? `${id('time')}-hint` : undefined)}
                          className={cn(inputCls, 'min-h-[50px] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50')}
                        >
                          <option value="">{form.date && slots.length === 0 ? t('Aucun créneau', 'No slots') : t('Sélectionner', 'Select')}</option>
                          {slots.map((g) => (
                            <optgroup key={pick(g.service, 'fr')} label={tx(g.service)}>
                              {g.slots.map((s) => (
                                <option key={s} value={s}>
                                  {prettyTime(s, lang)}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </Field>

                      <div className="sm:col-span-2">
                        <span id={id('guests-label')} className="block text-[13px] font-medium tracking-wide text-ink/60">
                          {t('Nombre de personnes', 'Number of guests')}
                        </span>
                        <div className="mt-2 flex items-center gap-4 border-b border-ink/20 pb-2">
                          <Users className="size-5 text-ink/40" strokeWidth={1.25} aria-hidden />
                          <button
                            type="button"
                            onClick={() => set('guests', Math.max(1, form.guests - 1))}
                            disabled={form.guests <= 1}
                            aria-label={t('Retirer une personne', 'Remove a guest')}
                            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Minus className="size-4" strokeWidth={1.5} />
                          </button>
                          <output
                            id={id('guests')}
                            aria-labelledby={id('guests-label')}
                            aria-live="polite"
                            className="min-w-[7.5rem] text-center font-display text-3xl tabular-nums"
                          >
                            {form.guests} <span className="text-lg text-ink/55">{form.guests > 1 ? t('personnes', 'guests') : t('personne', 'guest')}</span>
                          </output>
                          <button
                            type="button"
                            onClick={() => set('guests', Math.min(site.reservation.maxGuests, form.guests + 1))}
                            disabled={form.guests >= site.reservation.maxGuests}
                            aria-label={t('Ajouter une personne', 'Add a guest')}
                            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Plus className="size-4" strokeWidth={1.5} />
                          </button>
                        </div>
                        {form.guests >= site.reservation.maxGuests && (
                          <p className="pt-2 text-[13px] text-ink/55">
                            {t(
                              `Au-delà de ${site.reservation.maxGuests} personnes, contactez-nous pour une privatisation.`,
                              `For more than ${site.reservation.maxGuests} guests, contact us for a private booking.`,
                            )}
                          </p>
                        )}
                      </div>

                      <fieldset className="sm:col-span-2">
                        <legend className="text-[13px] font-medium tracking-wide text-ink/60">
                          {t('Occasion', 'Occasion')} <span className="font-normal text-ink/40">{t('(facultatif)', '(optional)')}</span>
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {occasions.map((o) => (
                            <button
                              key={o.id}
                              type="button"
                              aria-pressed={form.occasion === o.id}
                              onClick={() => set('occasion', form.occasion === o.id ? '' : o.id)}
                              className={cn(
                                'min-h-10 cursor-pointer rounded-full border px-4 text-sm transition-colors duration-300',
                                form.occasion === o.id ? 'border-accent bg-accent text-ivory' : 'border-ink/15 text-ink/70 hover:border-ink/50',
                              )}
                            >
                              {o[lang]}
                            </button>
                          ))}
                        </div>
                      </fieldset>

                      <Field id={id('message')} label={t('Message (facultatif)', 'Message (optional)')} className="sm:col-span-2">
                        <textarea
                          id={id('message')}
                          rows={3}
                          value={form.message}
                          maxLength={500}
                          onChange={(e) => set('message', e.target.value)}
                          className={cn(inputCls, 'resize-none')}
                          placeholder={t('Allergie, chaise haute, table en terrasse…', 'Allergy, high chair, terrace table…')}
                        />
                      </Field>
                    </div>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[13px] text-ink/50" aria-live="polite">
                        {submitted && Object.keys(errors).length > 0
                          ? t(
                              `${Object.keys(errors).length} champ${Object.keys(errors).length > 1 ? 's' : ''} à compléter.`,
                              `${Object.keys(errors).length} field${Object.keys(errors).length > 1 ? 's' : ''} to complete.`,
                            )
                          : t('Vos informations servent uniquement à votre réservation.', 'Your details are only used for your booking.')}
                      </p>
                      <Button type="submit" variant="accent" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
                        {status === 'sending' ? t('Envoi…', 'Sending…') : t('Demander ma table', 'Request my table')}
                      </Button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="done"
                    ref={panelRef}
                    tabIndex={-1}
                    role="status"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="focus:outline-none"
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-accent text-ivory">
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}>
                        <Check className="size-6" strokeWidth={1.75} aria-hidden />
                      </motion.span>
                    </span>
                    <p className="mt-6 font-display text-[2.2rem] leading-tight">
                      {status === 'sent'
                        ? t('Demande envoyée, merci !', 'Request sent, thank you!')
                        : status === 'error'
                          ? t('L’envoi n’a pas abouti.', 'Sending failed.')
                          : t(`Merci ${form.name.trim().split(' ')[0]}, votre demande est prête.`, `Thank you ${form.name.trim().split(' ')[0]}, your request is ready.`)}
                    </p>
                    <p className="mt-3 max-w-lg text-ink/65">
                      {status === 'sent'
                        ? t(
                            'Notre équipe vous confirme la table par message ou par téléphone. Vous pouvez aussi nous écrire sur WhatsApp pour aller plus vite.',
                            'Our team will confirm your table by message or phone. You can also message us on WhatsApp to speed things up.',
                          )
                        : status === 'error'
                          ? t('Pas d’inquiétude : envoyez-nous la même demande sur WhatsApp en un clic.', 'No worries: send us the same request on WhatsApp in one tap.')
                          : t(
                              'Envoyez-la sur WhatsApp en un clic : le message est déjà rédigé. Notre équipe vous confirme la table dès réception.',
                              'Send it on WhatsApp in one tap: the message is already written. Our team will confirm your table as soon as it arrives.',
                            )}
                    </p>

                    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-ink/10 py-6 sm:grid-cols-4">
                      {[
                        [t('Date', 'Date'), formatLongDate(form.date, lang)],
                        [t('Heure', 'Time'), prettyTime(form.time, lang)],
                        [t('Couverts', 'Guests'), `${form.guests} ${form.guests > 1 ? t('personnes', 'guests') : t('personne', 'guest')}`],
                        [t('Occasion', 'Occasion'), occasionLabel(form.occasion, lang) || '—'],
                      ].map(([k, v], i) => (
                        <div key={k} className={i === 0 ? 'col-span-2 sm:col-span-1' : undefined}>
                          <dt className="text-[13px] text-ink/50">{k}</dt>
                          <dd className="mt-1 font-display text-xl leading-tight first-letter:uppercase">{v}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <LinkButton href={whatsappLink(message)} variant="accent">
                        <WhatsAppIcon className="size-5" /> {t('Envoyer sur WhatsApp', 'Send on WhatsApp')}
                      </LinkButton>
                      {mailHref && (
                        <LinkButton href={mailHref} variant="outline-dark">
                          <Mail className="size-4" strokeWidth={1.5} aria-hidden /> {t('Envoyer par e-mail', 'Send by email')}
                        </LinkButton>
                      )}
                    </div>
                    <p className="mt-4 text-[13px] text-ink/50">
                      {site.contact.email && <>{t('E-mail', 'Email')} : {site.contact.email} · </>}
                      {t('Téléphone', 'Phone')} : {site.contact.phoneDisplay}
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-6 cursor-pointer text-sm text-ink/60 underline underline-offset-4 hover:text-ink"
                    >
                      {t('Modifier ma demande', 'Edit my request')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
