import { useLayoutEffect } from 'react'
import { gsap, dur } from '@/lib/motion'
import { NEUTRAL } from '@/lib/color'
import type { Theme } from '@/types'

/** Sets the page-level colour variables (used by header, buttons, text) for non-stage pages. */
export function usePageTheme(theme: Pick<Theme, 'bg' | 'ink' | 'deep'> & { accent?: string } = NEUTRAL) {
  useLayoutEffect(() => {
    gsap.to(document.documentElement, { '--bg': theme.bg, '--ink': theme.ink, '--deep': theme.deep, duration: dur(0.6), ease: 'power2.out', overwrite: 'auto' } as gsap.TweenVars)
  }, [theme.bg, theme.ink, theme.deep])
}
