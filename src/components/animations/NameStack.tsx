import { useLayoutEffect, useRef } from 'react'
import { characters } from '@/data/characters'
import { gsap, dur } from '@/lib/motion'
import { useUI } from '@/store/ui'

/**
 * All six names are stacked in one masked box. Changing character animates the letters of the
 * outgoing and incoming names; nothing is unmounted or re-rendered.
 */
export default function NameStack({ className = '' }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-name]'))
    const letters = (i: number) => Array.from(items[i].querySelectorAll('[data-l]'))
    let current = useUI.getState().index
    items.forEach((it, i) => {
      gsap.set(letters(i), { yPercent: i === current ? 0 : 115 })
      gsap.set(it, { visibility: i === current ? 'visible' : 'hidden' })
    })
    const unsub = useUI.subscribe((s) => {
      if (s.index === current) return
      const out = current
      const dir = s.dir
      current = s.index
      gsap.killTweensOf([...letters(out), ...letters(current)])
      gsap.to(letters(out), { yPercent: -115 * dir, duration: dur(0.5), stagger: 0.025 * dir, ease: 'power3.in', overwrite: true, onComplete: () => { gsap.set(items[out], { visibility: 'hidden' }) } })
      gsap.set(items[current], { visibility: 'visible' })
      gsap.fromTo(letters(current), { yPercent: 115 * dir }, { yPercent: 0, duration: dur(0.85), stagger: 0.04 * dir, delay: dur(0.18), ease: 'expo.out', overwrite: true })
    })
    return () => {
      unsub()
      gsap.killTweensOf(items.flatMap((_, i) => letters(i)))
    }
  }, [])

  return (
    <div ref={root} className={`grid font-display ${className}`} aria-live="polite">
      {characters.map((c) => (
        <div key={c.id} data-name={c.id} className="mask col-start-1 row-start-1 py-[0.06em]" style={{ lineHeight: 0.9 }}>
          <span className="sr-only">{c.name}</span>
          <span aria-hidden className="inline-block">
            {c.name.split('').map((ch, i) => (
              <span key={i} data-l className="inline-block will-change-transform">{ch}</span>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}
