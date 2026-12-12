import { describe, expect, it } from 'vitest'
import { resolvePositions, metrics, selectTarget } from './layout'
import { circularOffset } from './format'

describe('circular layout', () => {
  it('computes offsets in [-2, 3]', () => {
    expect([0, 1, 2, 3, 4, 5].map((i) => circularOffset(i, 0, 6))).toEqual([0, 1, 2, 3, -2, -1])
    expect([0, 1, 2, 3, 4, 5].map((i) => circularOffset(i, 5, 6))).toEqual([1, 2, 3, -2, -1, 0])
  })

  it('selected character is largest and fully opaque', () => {
    const m = metrics(1440, 900)
    const t0 = selectTarget(0, m)
    const t1 = selectTarget(1, m)
    expect(t0.scale).toBeGreaterThan(t1.scale)
    expect(t0.opacity).toBe(1)
    expect(t1.opacity).toBeLessThan(1)
  })

  it('wraps infinitely: stepping forward six times returns to the same layout', () => {
    let prev = resolvePositions(0, [], 6).pos
    for (let s = 1; s <= 6; s++) prev = resolvePositions(s % 6, prev, 6).pos
    expect(prev.map((p) => Math.abs(p) >= 3 ? 3 : p)).toEqual(resolvePositions(0, [], 6).pos.map((p) => Math.abs(p) >= 3 ? 3 : p))
  })

  it('a character leaving left re-enters from the right', () => {
    const a = resolvePositions(0, [], 6) // idx4 at -2
    const b = resolvePositions(1, a.pos, 6) // idx4 should move to -3
    expect(b.pos[4]).toBe(-3)
    const c = resolvePositions(2, b.pos, 6) // idx4 canonical becomes +2: teleport from hidden
    expect(c.pos[4]).toBe(2)
    expect(c.teleport[4]).toBe(true)
  })
})
