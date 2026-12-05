import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { site } from './config/site'
import { pick } from './lib/text'
import type { Lang, Txt } from './types'

/* ------------------------------------------------------------------
 * LANGUE DU SITE (FR / EN)
 * Ordre de priorité : ?lang=en dans l'adresse → choix mémorisé du visiteur
 * → langue du navigateur → site.defaultLang.
 * Astuce prospection : envoyez « …/?lang=en » à un client anglophone.
 * ------------------------------------------------------------------ */

const STORAGE_KEY = 'site-lang'
const isLang = (v: unknown): v is Lang => v === 'fr' || v === 'en'

function initialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (isLang(fromUrl)) return fromUrl
  } catch {
    /* ignore */
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    /* stockage indisponible */
  }
  const nav = (navigator.language || '').toLowerCase()
  if (nav.startsWith('en')) return 'en'
  if (nav.startsWith('fr')) return 'fr'
  return site.defaultLang
}

type I18n = {
  lang: Lang
  setLang: (l: Lang) => void
  /** t('Texte français', 'English text') */
  t: (fr: string, en: string) => string
  /** tx(valeurTraduisible) */
  tx: (v: Txt | undefined) => string
}

const Ctx = createContext<I18n | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (fr, en) => (lang === 'en' ? en : fr),
      tx: (v) => pick(v, lang),
    }),
    [lang, setLang],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useI18n doit être utilisé dans <LangProvider>')
  return ctx
}
