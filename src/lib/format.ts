export const money = (n: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export const pad = (n: number): string => String(n).padStart(2, '0')

/** Circular signed offset of index i from the selected index, in the range [-2, 3] for n = 6. */
export const circularOffset = (i: number, selected: number, n: number): number => {
  const half = Math.floor(n / 2)
  let d = (((i - selected) % n) + n) % n
  if (d > half) d -= n
  return d
}
