import { useI18n } from '../i18n'
import { cn } from '../lib/utils'
import type { Lang } from '../types'

const options: { id: Lang; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'en', label: 'EN', name: 'English' },
]

/** Bascule FR / EN. Hérite de la couleur du texte parent. */
export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div role="group" aria-label={t('Langue du site', 'Site language')} className={cn('flex items-center text-[13px] tracking-wide', className)}>
      {options.map((o, i) => (
        <span key={o.id} className="flex items-center">
          {i > 0 && <span aria-hidden className="mx-0.5 opacity-35">/</span>}
          <button
            type="button"
            lang={o.id}
            title={o.name}
            aria-pressed={lang === o.id}
            onClick={() => setLang(o.id)}
            className={cn(
              'grid min-h-11 min-w-9 cursor-pointer place-items-center px-1 transition-opacity',
              lang === o.id ? 'font-semibold opacity-100 underline decoration-1 underline-offset-[6px]' : 'opacity-55 hover:opacity-100',
            )}
          >
            {o.label}
            <span className="sr-only"> ({o.name})</span>
          </button>
        </span>
      ))}
    </div>
  )
}
