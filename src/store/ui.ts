import { create } from 'zustand'
import type { Mode } from '@/types'
import { characters } from '@/data/characters'

interface UIState {
  mode: Mode
  index: number
  introDone: boolean
  /** Direction of the last index change (1 = next, -1 = previous) */
  dir: 1 | -1
  drawerOpen: boolean
  setMode: (m: Mode) => void
  setIndex: (i: number) => void
  step: (delta: 1 | -1) => void
  finishIntro: () => void
  setDrawer: (open: boolean) => void
}

const N = characters.length
const wrap = (i: number) => ((i % N) + N) % N

export const useUI = create<UIState>((set, get) => ({
  mode: 'landing',
  index: 0,
  introDone: false,
  dir: 1,
  drawerOpen: false,
  setMode: (mode) => set({ mode }),
  setIndex: (i) => {
    const next = wrap(i)
    const cur = get().index
    if (next === cur) return
    // choose the shortest circular direction
    let diff = next - cur
    if (diff > N / 2) diff -= N
    if (diff < -N / 2) diff += N
    set({ index: next, dir: diff >= 0 ? 1 : -1 })
  },
  step: (delta) => set((s) => ({ index: wrap(s.index + delta), dir: delta })),
  finishIntro: () => set({ introDone: true }),
  setDrawer: (drawerOpen) => set({ drawerOpen }),
}))
