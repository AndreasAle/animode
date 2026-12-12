import { useLayoutEffect, type RefObject } from 'react'
import { gsap, dur } from '@/lib/motion'
import { useUI } from '@/store/ui'
import type { Mode } from '@/types'

/**
 * Shows/hides a HUD group when the scene mode changes. Children marked [data-r] are staggered in.
 * The group stays mounted (no remounting between scenes).
 */
export function useModeReveal(ref: RefObject<HTMLElement | null>, mode: Mode, delay = 0.35) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const items = () => Array.from(el.querySelectorAll('[data-r]'))
    gsap.set(el, { autoAlpha: useUI.getState().mode === mode ? 1 : 0 })
    const unsub = useUI.subscribe((s, p) => {
      if (s.mode === p.mode) return
      if (s.mode === mode) {
        gsap.set(el, { autoAlpha: 1 })
        gsap.fromTo(items(), { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: dur(0.85), ease: 'power3.out', delay: dur(delay), overwrite: true })
      } else if (p.mode === mode) {
        gsap.to(items(), { opacity: 0, y: -12, duration: dur(0.28), ease: 'power2.in', overwrite: true })
        gsap.set(el, { autoAlpha: 0, delay: dur(0.3) })
      }
    })
    return () => {
      unsub()
      gsap.killTweensOf(el)
      gsap.killTweensOf(items())
    }
  }, [ref, mode, delay])
}
