import type { Lang, Txt } from '../types'

/** Renvoie le texte dans la langue demandée (sans React : utilisable aussi par vite.config.ts). */
export const pick = (value: Txt | undefined, lang: Lang): string => {
  if (value === undefined) return ''
  return typeof value === 'string' ? value : (value[lang] ?? value.fr)
}

export const intlLocale = (lang: Lang) => (lang === 'en' ? 'en-GB' : 'fr-FR')
