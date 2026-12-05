import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { menuItemsById } from './content/menu'
import type { MenuItem } from './types'

/* ------------------------------------------------------------------
 * PRÉ-COMMANDE
 * Panier côté navigateur uniquement (aucun serveur) : le client compose sa
 * commande depuis la carte, puis l'envoie au restaurant sur WhatsApp.
 * ------------------------------------------------------------------ */

const STORAGE_KEY = 'site-order'
const MAX_QTY = 20

type Lines = Record<string, number>

type OrderCtx = {
  lines: { item: MenuItem; qty: number }[]
  count: number
  total: number
  qtyOf: (id: string) => number
  add: (id: string) => void
  remove: (id: string) => void
  clear: () => void
  isOpen: boolean
  open: () => void
  close: () => void
}

const Ctx = createContext<OrderCtx | null>(null)

function loadLines(): Lines {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Lines
    return Object.fromEntries(
      Object.entries(parsed).filter(([id, q]) => menuItemsById.has(id) && Number.isInteger(q) && q > 0 && q <= MAX_QTY),
    )
  } catch {
    return {}
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Lines>(loadLines)
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
    } catch {
      /* stockage indisponible : le panier reste en mémoire */
    }
  }, [quantities])

  const add = useCallback(
    (id: string) => setQuantities((q) => ({ ...q, [id]: Math.min(MAX_QTY, (q[id] ?? 0) + 1) })),
    [],
  )
  const remove = useCallback(
    (id: string) => {
      const next = { ...quantities }
      if ((next[id] ?? 0) <= 1) delete next[id]
      else next[id] -= 1
      setQuantities(next)
      // Panier vide : le panneau se referme
      if (Object.keys(next).length === 0) setOpen(false)
    },
    [quantities],
  )
  /** Vide le panier (le panneau reste ouvert si l'écran de confirmation est affiché). */
  const clear = useCallback(() => setQuantities({}), [])

  const value = useMemo<OrderCtx>(() => {
    const lines = Object.entries(quantities)
      .map(([id, qty]) => ({ item: menuItemsById.get(id)!, qty }))
      .filter((l) => l.item)
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.item.price, 0),
      qtyOf: (id) => quantities[id] ?? 0,
      add,
      remove,
      clear,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
    }
  }, [quantities, add, remove, clear, isOpen])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useOrder() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useOrder doit être utilisé dans <OrderProvider>')
  return ctx
}
