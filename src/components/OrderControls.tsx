import { Minus, Plus } from 'lucide-react'
import { site } from '../config/site'
import { useI18n } from '../i18n'
import { cn } from '../lib/utils'
import { useOrder } from '../order'

/**
 * Bouton « Ajouter » d'un plat, qui devient un sélecteur de quantité une fois le plat ajouté.
 * tone : 'light' sur fond clair, 'dark' sur fond sombre.
 */
export function AddToOrder({
  id,
  name,
  tone = 'light',
  className,
}: {
  id: string
  name: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  const { qtyOf, add, remove } = useOrder()
  const { t } = useI18n()
  if (!site.order.enabled) return null
  const qty = qtyOf(id)
  const ring = tone === 'light' ? 'border-ink/20 hover:border-ink' : 'border-ivory/30 hover:border-ivory'

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => add(id)}
        aria-label={t(`Ajouter ${name} à ma commande`, `Add ${name} to my order`)}
        className={cn(
          'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-colors',
          tone === 'light' ? 'border-accent/40 text-accent hover:bg-accent hover:text-ivory' : 'border-sand/50 text-sand hover:bg-sand hover:text-ink',
          className,
        )}
      >
        <Plus className="size-3.5" strokeWidth={2} aria-hidden /> {t('Ajouter', 'Add')}
      </button>
    )
  }

  return (
    <div className={cn('inline-flex items-center gap-2', className)} role="group" aria-label={t(`Quantité : ${name}`, `Quantity: ${name}`)}>
      <button
        type="button"
        onClick={() => remove(id)}
        aria-label={t(`Retirer un ${name}`, `Remove one ${name}`)}
        className={cn('grid size-10 cursor-pointer place-items-center rounded-full border transition-colors', ring)}
      >
        <Minus className="size-3.5" strokeWidth={2} />
      </button>
      <output aria-live="polite" className="min-w-6 text-center text-[15px] font-semibold tabular-nums">
        {qty}
      </output>
      <button
        type="button"
        onClick={() => add(id)}
        aria-label={t(`Ajouter un ${name}`, `Add one more ${name}`)}
        className={cn('grid size-10 cursor-pointer place-items-center rounded-full border transition-colors', ring)}
      >
        <Plus className="size-3.5" strokeWidth={2} />
      </button>
    </div>
  )
}
