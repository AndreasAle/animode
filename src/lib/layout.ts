import type { Mode } from '@/types'

export interface Metrics {
  vw: number
  vh: number
  mobile: boolean
  /** rendered image height (px) at scale 1 */
  baseH: number
  /** distance from viewport bottom to the floor line */
  floor: number
}

export interface Target {
  x: number
  y: number
  scale: number
  opacity: number
  blur: number
  z: number
  shadow: number
}

export const HIDDEN = 3

export function metrics(vw: number, vh: number): Metrics {
  const mobile = vw < 768
  const tablet = !mobile && vw < 1100
  if (mobile) return { vw, vh, mobile, baseH: Math.min(vh * 0.5, vw * 1.4), floor: vh * 0.31 }
  if (tablet) return { vw, vh, mobile, baseH: Math.min(vh * 0.52, vw * 0.7), floor: vh * 0.16 }
  return { vw, vh, mobile, baseH: Math.min(vh * 0.62, vw * 0.58), floor: vh * 0.165 }
}

const LANDING_SCALE = [0.98, 0.9, 1.04, 0.94, 1.0, 0.9]
const LANDING_DY = [0, 0.022, -0.016, 0.012, -0.022, 0.016]

/** Landing line-up: all six share one floor with small depth differences. */
export function landingTarget(i: number, m: Metrics): Target {
  const sp = m.mobile ? m.vw * 0.135 : m.vw * 0.148
  const k = m.mobile ? 0.8 : 0.9
  const s = LANDING_SCALE[i] * k
  return { x: (i - 2.5) * sp, y: LANDING_DY[i] * m.vh, scale: s, opacity: 1, blur: 0, z: Math.round(s * 100), shadow: 0.9 }
}

/** Coverflow position p: 0 selected, ±1/±2 visible neighbours, ±3 hidden. */
export function selectTarget(p: number, m: Metrics): Target {
  const a = Math.abs(p)
  const sign = Math.sign(p)
  if (a >= HIDDEN) {
    return { x: sign * m.vw * 0.62, y: -m.vh * 0.05, scale: 0.4, opacity: 0, blur: 6, z: 1, shadow: 0 }
  }
  if (a === 0) {
    return { x: 0, y: 0, scale: m.mobile ? 1.04 : 1.12, opacity: 1, blur: 0, z: 20, shadow: 1 }
  }
  const gap = m.mobile ? m.vw * 0.46 : m.vw * 0.235
  const step = m.mobile ? m.vw * 0.22 : m.vw * 0.12
  const scales = [1, 0.66, 0.5]
  const opac = [1, m.mobile ? 0.7 : 0.6, m.mobile ? 0.2 : 0.32]
  return {
    x: sign * (gap + (a - 1) * step),
    y: -a * m.vh * 0.018,
    scale: scales[a] * (m.mobile ? 0.95 : 1),
    opacity: opac[a],
    blur: a === 1 ? 1.2 : 2.6,
    z: 20 - a * 4,
    shadow: a === 1 ? 0.55 : 0.3,
  }
}

/** Detail / shop-the-look: the selected character owns the stage; neighbours wait in the wings. */
export function lookTarget(p: number, m: Metrics): Target {
  if (p === 0) {
    if (m.mobile) return { x: 0, y: -m.vh * 0.17, scale: 0.8, opacity: 1, blur: 0, z: 20, shadow: 1 }
    const s = Math.min(1.2, (m.vh * 0.71) / m.baseH)
    return { x: m.vw < 1100 ? m.vw * 0.02 : 0, y: m.vh < 760 ? 0 : 0, scale: s, opacity: 1, blur: 0, z: 20, shadow: 1 }
  }
  const sign = Math.sign(p) || 1
  return { x: sign * m.vw * 0.42, y: m.mobile ? -m.vh * 0.17 : 0, scale: m.mobile ? 0.7 : 1, opacity: 0, blur: 8, z: 5, shadow: 0 }
}

export const targetFor = (mode: Mode, p: number, i: number, m: Metrics): Target =>
  mode === 'landing' ? landingTarget(i, m) : mode === 'select' ? selectTarget(p, m) : lookTarget(p, m)

/**
 * Resolve each character's continuous coverflow position, given its previous position.
 * Keeps hidden characters on the side they exited, and re-enters them from the side they will appear on.
 */
export function resolvePositions(selected: number, prev: number[], n: number): { pos: number[]; teleport: boolean[] } {
  const half = Math.floor(n / 2)
  const pos: number[] = []
  const teleport: boolean[] = []
  for (let i = 0; i < n; i++) {
    let c = (((i - selected) % n) + n) % n
    if (c > half) c -= n // canonical range [-2, 3]
    const before = prev[i] ?? c
    if (Math.abs(c) < HIDDEN) {
      pos.push(c)
      teleport.push(Math.abs(before) >= HIDDEN)
    } else {
      // exactly +/-3: leave through the side we were heading to
      pos.push(before < 0 ? -HIDDEN : before > 0 ? HIDDEN : c)
      teleport.push(false)
    }
  }
  return { pos, teleport }
}
