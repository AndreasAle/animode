const toRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

/** Mix colour a toward b by t (0..1), returns #rrggbb. */
export const mix = (a: string, b: string, t: number): string => {
  const A = toRgb(a)
  const B = toRgb(b)
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')
}

export const NEUTRAL = { bg: '#e4dfd5', deep: '#cfc9bc', ink: '#16140f', accent: '#f6f3ec' }
