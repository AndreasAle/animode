import Lenis from 'lenis'
import { gsap, ScrollTrigger, reducedMotion } from './motion'

let lenis: Lenis | null = null
let tick: ((t: number) => void) | null = null

export function initSmoothScroll() {
  if (lenis || reducedMotion()) return
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (t: number) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
}

export function destroySmoothScroll() {
  if (tick) gsap.ticker.remove(tick)
  lenis?.destroy()
  lenis = null
  tick = null
}

export const lockScroll = () => lenis?.stop()
export const unlockScroll = () => lenis?.start()
export const scrollToTop = () => {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}
