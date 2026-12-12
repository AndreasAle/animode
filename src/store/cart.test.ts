import { describe, expect, it } from 'vitest'
import { addLine, subtotal, itemCount } from './cart'

describe('cart math', () => {
  it('merges identical product and size, keeps sizes separate', () => {
    let l = addLine([], 'shadow-outer', 'M')
    l = addLine(l, 'shadow-outer', 'M')
    l = addLine(l, 'shadow-outer', 'L')
    expect(l).toHaveLength(2)
    expect(itemCount(l)).toBe(3)
  })
  it('computes subtotal', () => {
    const l = addLine(addLine([], 'shadow-outer', 'M', 2), 'shadow-tee', 'M')
    expect(subtotal(l)).toBe(420 * 2 + 78)
  })
  it('caps quantity at 10', () => {
    expect(addLine([{ productId: 'shadow-tee', size: 'M', qty: 10 }], 'shadow-tee', 'M')[0].qty).toBe(10)
  })
})
