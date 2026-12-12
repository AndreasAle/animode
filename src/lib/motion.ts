import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const reducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Scale a duration; collapses to ~0 when the user prefers reduced motion. */
export const dur = (seconds: number): number => (reducedMotion() ? 0.001 : seconds)

export const EASE = {
  out: 'power3.out',
  inOut: 'power3.inOut',
  expo: 'expo.out',
}

export { gsap, ScrollTrigger }
