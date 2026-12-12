import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine } from '@/types'
import { getProduct } from '@/data/products'

interface CartState {
  lines: CartLine[]
  add: (productId: string, size: string, qty?: number) => void
  addMany: (items: { productId: string; size: string }[]) => void
  setQty: (productId: string, size: string, qty: number) => void
  remove: (productId: string, size: string) => void
  clear: () => void
}

const same = (l: CartLine, id: string, size: string) => l.productId === id && l.size === size

export const addLine = (lines: CartLine[], productId: string, size: string, qty = 1): CartLine[] => {
  const existing = lines.find((l) => same(l, productId, size))
  if (existing) return lines.map((l) => (l === existing ? { ...l, qty: Math.min(10, l.qty + qty) } : l))
  return [...lines, { productId, size, qty: Math.min(10, qty) }]
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (productId, size, qty = 1) => set((s) => ({ lines: addLine(s.lines, productId, size, qty) })),
      addMany: (items) =>
        set((s) => ({ lines: items.reduce((acc, it) => addLine(acc, it.productId, it.size, 1), s.lines) })),
      setQty: (productId, size, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => !same(l, productId, size)) : s.lines.map((l) => (same(l, productId, size) ? { ...l, qty: Math.min(10, qty) } : l)),
        })),
      remove: (productId, size) => set((s) => ({ lines: s.lines.filter((l) => !same(l, productId, size)) })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: 'animode-bag-v1',
      // drop lines whose product no longer exists
      merge: (persisted, current) => {
        const p = persisted as Partial<CartState> | undefined
        return { ...current, lines: (p?.lines ?? []).filter((l) => getProduct(l.productId)) }
      },
    },
  ),
)

export const subtotal = (lines: CartLine[]): number =>
  lines.reduce((sum, l) => sum + (getProduct(l.productId)?.price ?? 0) * l.qty, 0)

export const itemCount = (lines: CartLine[]): number => lines.reduce((n, l) => n + l.qty, 0)
