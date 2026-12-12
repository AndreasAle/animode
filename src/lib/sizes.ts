import type { Product } from '@/types'

/** Pre-selected size: the middle of the run, so "add" is one tap. */
export const defaultSize = (p: Product): string => p.sizes[Math.min(p.sizes.length - 1, Math.floor(p.sizes.length / 2))]
