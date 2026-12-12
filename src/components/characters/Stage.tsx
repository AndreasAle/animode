import { useLayoutEffect, useRef } from 'react'
import { characters } from '@/data/characters'
import { gsap, dur, reducedMotion } from '@/lib/motion'
import { useUI } from '@/store/ui'
import { HIDDEN, landingTarget, metrics, resolvePositions, targetFor, type Metrics } from '@/lib/layout'
import { circularOffset } from '@/lib/format'
import { NEUTRAL, mix } from '@/lib/color'
import type { Mode } from '@/types'
import Wordmark from './Wordmark'
import LandingHUD from './LandingHUD'
import SelectHUD from './SelectHUD'
import LookHUD from './LookHUD'

const N = characters.length
const root$ = () => document.documentElement

/** Scene palette: neutral studio, faintly tinted in the selector, fully themed in the look. */
function palette(mode: Mode, index: number) {
  const t = characters[index].theme
  if (mode === 'look') return { bg: t.bg, ink: t.ink, deep: t.deep, accent: t.accent }
  if (mode === 'select') return { bg: mix(NEUTRAL.bg, t.bg, 0.16), ink: NEUTRAL.ink, deep: mix(NEUTRAL.deep, t.deep, 0.18), accent: NEUTRAL.accent }
  return NEUTRAL
}

export default function Stage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const charRefs = useRef<(HTMLButtonElement | null)[]>([])

  useLayoutEffect(() => {
    const rootEl = rootRef.current!
    const els = charRefs.current.filter(Boolean) as HTMLButtonElement[]
    const imgs = els.map((e) => e.querySelector('img') as HTMLImageElement)
    const shadows = els.map((e) => e.querySelector('[data-shadow]') as HTMLElement)
    const wordmark = rootEl.querySelector('[data-wordmark]') as HTMLElement
    const wmLetters = Array.from(wordmark.querySelectorAll('[data-l]'))
    const studio = rootEl.querySelector('[data-studio]') as HTMLElement
    const bigNames = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-bigname]'))
    const bigLetters = (i: number) => Array.from(bigNames[i].querySelectorAll('[data-l]'))

    let m: Metrics = metrics(innerWidth, innerHeight)
    let pos: number[] = characters.map((_, i) => circularOffset(i, useUI.getState().index, N))
    let inputLocked = !useUI.getState().introDone && !reducedMotion()
    let idle: gsap.core.Tween | null = null
    const q = gsap.utils.selector(rootEl)

    document.body.classList.add('no-scroll')
    gsap.set(els, { xPercent: -50 })

    const readMetrics = () => {
      m = metrics(innerWidth, innerHeight)
      rootEl.style.setProperty('--ch', `${m.baseH}px`)
      rootEl.style.setProperty('--floor', `${m.floor}px`)
      rootEl.style.setProperty('--wm', `${m.mobile ? m.vh * 0.19 : m.floor * 0.1 + m.vh * 0.12}px`)
      return m
    }

    const paint = (mode: Mode, index: number, duration: number) => {
      const p = palette(mode, index)
      gsap.to(root$(), { '--bg': p.bg, '--ink': p.ink, '--deep': p.deep, '--accent': p.accent, duration, ease: 'power2.inOut', overwrite: 'auto' } as gsap.TweenVars)
    }

    const bigNameState = (mode: Mode, index: number, animate: boolean, dir: number) => {
      bigNames.forEach((el, i) => {
        const on = mode === 'look' && i === index
        const letters = bigLetters(i)
        if (!animate) {
          gsap.set(el, { autoAlpha: on ? 1 : 0 })
          gsap.set(letters, { yPercent: on ? 0 : 110 })
          return
        }
        if (on) {
          gsap.set(el, { autoAlpha: 1 })
          gsap.fromTo(letters, { yPercent: 110 * dir }, { yPercent: 0, duration: dur(1.1), stagger: 0.05 * dir, delay: dur(0.25), ease: 'expo.out', overwrite: true })
        } else if (el.style.visibility !== 'hidden') {
          gsap.to(letters, { yPercent: -110 * dir, duration: dur(0.6), stagger: 0.03 * dir, ease: 'power3.in', overwrite: true })
          gsap.set(el, { autoAlpha: 0, delay: dur(0.75) })
        }
      })
    }

    const startIdle = (mode: Mode, index: number) => {
      idle?.kill()
      idle = null
      gsap.to(imgs, { scaleY: 1, duration: 0.4, overwrite: 'auto' })
      if (mode !== 'look' || reducedMotion()) return
      idle = gsap.to(imgs[index], { scaleY: 1.007, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '50% 100%', delay: 1.4 })
    }

    /** Move every character to the layout of `mode`. Single code path for all scenes. */
    const apply = (mode: Mode, index: number, o: { duration: number; ease?: string; stagger?: number; delay?: number }) => {
      readMetrics()
      let targets
      if (mode === 'landing') {
        pos = characters.map((_, i) => circularOffset(i, index, N))
        targets = characters.map((_, i) => landingTarget(i, m))
      } else {
        const r = resolvePositions(index, pos, N)
        r.pos.forEach((p, i) => {
          if (!r.teleport[i]) return
          const t0 = targetFor(mode, Math.sign(p) * HIDDEN, i, m)
          gsap.set(els[i], { x: t0.x, y: t0.y, scale: t0.scale, autoAlpha: 0 })
        })
        pos = r.pos
        targets = pos.map((p, i) => targetFor(mode, p, i, m))
      }
      const d = dur(o.duration)
      targets.forEach((t, i) => {
        gsap.set(els[i], { zIndex: t.z })
        gsap.to(els[i], { x: t.x, y: t.y, scale: t.scale, autoAlpha: t.opacity, duration: d, ease: o.ease ?? 'power3.inOut', delay: (o.delay ?? 0) + (o.stagger ?? 0) * i, overwrite: 'auto' })
        gsap.to(imgs[i], { filter: `blur(${t.blur}px)`, duration: d, ease: o.ease ?? 'power3.inOut', delay: o.delay ?? 0, overwrite: 'auto' })
        gsap.to(shadows[i], { opacity: t.shadow, duration: d, ease: 'power2.out', overwrite: 'auto' })
        els[i].tabIndex = t.opacity < 0.25 || mode === 'look' ? -1 : 0
      })
    }

    const snap = (mode: Mode, index: number) => {
      apply(mode, index, { duration: 0 })
      gsap.set(root$(), { '--bg': palette(mode, index).bg, '--ink': palette(mode, index).ink, '--deep': palette(mode, index).deep, '--accent': palette(mode, index).accent })
      gsap.set(wordmark, { autoAlpha: mode === 'landing' ? 1 : mode === 'select' ? 0.55 : 0 })
      gsap.set(wmLetters, { yPercent: 0 })
      bigNameState(mode, index, false, 1)
      startIdle(mode, index)
    }

    const fitText = () => {
      const fit = (el: HTMLElement, target: number) => {
        el.style.fontSize = '100px'
        const w = el.scrollWidth
        if (w > 0) el.style.fontSize = `${(100 * target) / w}px`
      }
      fit(wordmark.querySelector('[data-fit]') as HTMLElement, innerWidth * 0.93)
      bigNames.forEach((b) => fit(b.querySelector('[data-fit]') as HTMLElement, innerWidth * (m.mobile ? 0.98 : 0.8)))
    }

    // ---------- initial state + entrance ----------
    readMetrics()
    const state0 = useUI.getState()
    const isIntro = !state0.introDone && !reducedMotion() && state0.mode === 'landing'

    const finishIntroState = () => {
      inputLocked = false
      useUI.getState().finishIntro()
      document.documentElement.classList.remove('intro-pending')
    }

    const runIntro = () => {
      const targets = characters.map((_, i) => landingTarget(i, m))
      const navItems = Array.from(document.querySelectorAll('[data-intro]'))
      const hudItems = q('[data-landing-hud] [data-r]')
      gsap.set(navItems, { opacity: 0, y: -14 })
      gsap.set(hudItems, { opacity: 0, y: 18 })
      document.documentElement.classList.remove('intro-pending')
      gsap.set(studio, { opacity: 0 })
      gsap.set(wmLetters, { yPercent: 112 })
      els.forEach((el, i) => {
        const t = targets[i]
        gsap.set(el, { x: t.x, y: t.y + 90, scale: t.scale * 0.94, autoAlpha: 0, zIndex: t.z })
        gsap.set(imgs[i], { filter: 'blur(14px)' })
        gsap.set(shadows[i], { opacity: 0 })
      })
      gsap.set(root$(), { '--bg': NEUTRAL.bg, '--ink': NEUTRAL.ink })
      const tl = gsap.timeline({ onComplete: finishIntroState, defaults: { overwrite: 'auto' } })
      tl.to(studio, { opacity: 1, duration: 0.5, ease: 'power1.out' }, 0)
        .to(navItems, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.2)
        .to(wmLetters, { yPercent: 0, duration: 1, stagger: 0.05, ease: 'expo.out' }, 0.35)
      els.forEach((el, i) => {
        const t = targets[i]
        const at = 0.7 + i * 0.1
        tl.to(el, { y: t.y, scale: t.scale, autoAlpha: 1, duration: 0.95, ease: 'expo.out' }, at)
          .to(imgs[i], { filter: 'blur(0px)', duration: 0.8, ease: 'power2.out' }, at)
          .to(shadows[i], { opacity: t.shadow, duration: 0.8, ease: 'power2.out' }, at + 0.2)
      })
      tl.to(hudItems, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 1.75)
    }

    fitText()
    if (document.fonts?.ready) void document.fonts.ready.then(fitText)

    if (isIntro) {
      pos = characters.map((_, i) => circularOffset(i, state0.index, N))
      runIntro()
    } else {
      document.documentElement.classList.remove('intro-pending')
      snap(state0.mode, state0.index)
      inputLocked = false
      if (!state0.introDone) state0.finishIntro()
    }

    // ---------- reactive transitions (store -> GSAP, no React renders) ----------
    const unsub = useUI.subscribe((s, p) => {
      if (s.mode !== p.mode) {
        const toLook = s.mode === 'look'
        const fromLook = p.mode === 'look'
        const long = toLook || fromLook
        apply(s.mode, s.index, { duration: long ? 1.25 : 1.05, ease: 'power3.inOut', stagger: s.mode === 'landing' ? 0.04 : 0 })
        paint(s.mode, s.index, long ? 1.2 : 0.9)
        gsap.to(wordmark, { autoAlpha: s.mode === 'landing' ? 1 : s.mode === 'select' ? 0.55 : 0, duration: dur(0.8), ease: 'power2.inOut', overwrite: 'auto' })
        bigNameState(s.mode, s.index, true, 1)
        startIdle(s.mode, s.index)
      } else if (s.index !== p.index) {
        apply(s.mode, s.index, { duration: s.mode === 'look' ? 1.0 : 0.85, ease: 'power3.out' })
        if (s.mode !== 'landing') paint(s.mode, s.index, 0.9)
        bigNameState(s.mode, s.index, true, s.dir)
        startIdle(s.mode, s.index)
      }
    })

    // ---------- input: wheel / drag / keys ----------
    let acc = 0
    let accTimer = 0
    let lockUntil = 0
    let lastWheel = 0
    const onWheel = (e: WheelEvent) => {
      const st = useUI.getState()
      if (inputLocked || st.drawerOpen) return
      if ((e.target as HTMLElement).closest('[data-scroll]')) return
      e.preventDefault()
      const now = performance.now()
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      const gap = now - lastWheel
      lastWheel = now
      if (now < lockUntil) {
        if (gap < 60) lockUntil = Math.max(lockUntil, now + 110) // trackpad inertia tail
        return
      }
      acc += delta
      window.clearTimeout(accTimer)
      accTimer = window.setTimeout(() => (acc = 0), 160)
      if (Math.abs(acc) < 45) return
      const dir = acc > 0 ? 1 : -1
      acc = 0
      lockUntil = now + 650
      if (st.mode === 'landing') {
        if (dir > 0) st.setMode('select')
      } else if (st.mode === 'select' || st.mode === 'look') {
        st.step(dir)
      }
    }

    let down: { x: number; y: number; id: number } | null = null
    let dragged = false
    const onDown = (e: PointerEvent) => {
      if (inputLocked) return
      if ((e.target as HTMLElement).closest('[data-no-drag]')) return
      down = { x: e.clientX, y: e.clientY, id: e.pointerId }
      dragged = false
    }
    const onMove = (e: PointerEvent) => {
      if (down && Math.abs(e.clientX - down.x) > 10) dragged = true
    }
    const onUp = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - down.x
      const dy = e.clientY - down.y
      down = null
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        const st = useUI.getState()
        if (st.mode === 'select' || st.mode === 'look') st.step(dx < 0 ? 1 : -1)
        else if (st.mode === 'landing' && dx < 0) st.setMode('select')
      }
    }
    const onClickChar = (i: number) => {
      if (dragged || inputLocked) return
      const st = useUI.getState()
      if (st.mode === 'landing') {
        st.setIndex(i)
        st.setMode('select')
      } else if (st.mode === 'select') {
        if (i === st.index) st.setMode('look')
        else st.setIndex(i)
      }
    }
    const clickHandlers = els.map((_, i) => () => onClickChar(i))
    els.forEach((el, i) => el.addEventListener('click', clickHandlers[i]))

    const onKey = (e: KeyboardEvent) => {
      const st = useUI.getState()
      if (inputLocked || st.drawerOpen) return
      const tag = (e.target as HTMLElement).tagName
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (st.mode === 'landing') st.setMode('select')
        else st.step(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (st.mode !== 'landing') st.step(-1)
      } else if (e.key === 'Enter' && st.mode === 'select' && (e.target as HTMLElement) === document.body) {
        st.setMode('look')
      } else if (e.key === 'Escape') {
        if (st.mode === 'look') st.setMode('select')
        else if (st.mode === 'select') st.setMode('landing')
      }
    }

    // ---------- cursor parallax (mouse only, decorative) ----------
    const px = imgs.map((img) => gsap.quickTo(img, 'x', { duration: 0.9, ease: 'power3.out' }))
    const wx = gsap.quickTo(wordmark.querySelector('[data-fit]') as HTMLElement, 'x', { duration: 1.2, ease: 'power3.out' })
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reducedMotion()) return
      const mode = useUI.getState().mode
      if (mode === 'look') return
      const nx = (e.clientX / innerWidth - 0.5) * 2
      px.forEach((fn, i) => fn(-nx * ((pos[i] ?? 0) === 0 ? 12 : 6)))
      wx(nx * 14)
    }

    const onResize = () => {
      fitText()
      const s = useUI.getState()
      apply(s.mode, s.index, { duration: 0 })
    }

    rootEl.addEventListener('wheel', onWheel, { passive: false })
    rootEl.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointermove', onPointer)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    return () => {
      unsub()
      rootEl.removeEventListener('wheel', onWheel)
      rootEl.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      els.forEach((el, i) => el.removeEventListener('click', clickHandlers[i]))
      window.clearTimeout(accTimer)
      idle?.kill()
      gsap.killTweensOf([...els, ...imgs, ...shadows, wordmark, ...wmLetters, studio, root$()])
      bigNames.forEach((_, i) => gsap.killTweensOf(bigLetters(i)))
      document.body.classList.remove('no-scroll')
    }
  }, [])

  return (
    <div ref={rootRef} className="fixed inset-0 overflow-hidden select-none" style={{ touchAction: 'pan-y' }} data-stage>
      <div data-studio className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 80% at 50% 28%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 62%)' }} />
        <div className="absolute inset-x-0 bottom-0" style={{ height: 'calc(var(--floor) + 5vh)', background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, color-mix(in srgb, var(--deep) 55%, transparent) 100%)', opacity: 0.55 }} />
        <div className="absolute inset-x-0" style={{ bottom: 'calc(var(--floor) - 1px)', height: 1, background: 'color-mix(in srgb, var(--ink) 12%, transparent)' }} />
      </div>

      <Wordmark />

      {/* oversized per-character typography for the look scene */}
      <div className="pointer-events-none absolute inset-x-0 flex justify-center" style={{ top: 'calc(var(--floor) * 0.2 + 9vh)', zIndex: 2 }} aria-hidden>
        <div className="relative w-full" style={{ height: '34vw', maxHeight: '60vh' }}>
          {characters.map((c) => (
            <div key={c.id} data-bigname className="font-display absolute inset-x-0 top-0 flex justify-center" style={{ color: c.theme.accent, opacity: 0.0, visibility: 'hidden' }}>
              <div className="mask" style={{ lineHeight: 0.9, paddingBottom: '0.05em' }}>
                <span data-fit className="inline-block whitespace-nowrap" style={{ opacity: 0.34 }}>
                  {c.name.split('').map((ch, i) => (
                    <span key={i} data-l className="inline-block">{ch}</span>
                  ))}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {characters.map((c, i) => (
        <button
          key={c.id}
          ref={(el) => { charRefs.current[i] = el }}
          type="button"
          className="stage-char block cursor-pointer"
          style={{ bottom: 'var(--floor)', visibility: 'hidden' }}
          aria-label={`${c.name} — ${c.tagline}`}
          data-char={c.id}
        >
          <img src={c.image} alt={c.alt} draggable={false} decoding="async" fetchPriority={i < 3 ? 'high' : 'auto'} className="block max-w-none" style={{ height: 'var(--ch)', width: 'auto', transformOrigin: '50% 100%' }} />
          <span
            data-shadow
            aria-hidden
            className="pointer-events-none absolute left-1/2 bottom-0 block rounded-[50%]"
            style={{
              width: '78%', height: 'calc(var(--ch) * 0.05)', transform: 'translate(-50%, 55%)',
              background: 'radial-gradient(closest-side, rgba(0,0,0,0.5), rgba(0,0,0,0) 100%)', filter: 'blur(5px)', zIndex: -1, opacity: 0,
            }}
          />
        </button>
      ))}

      <LandingHUD />
      <SelectHUD />
      <LookHUD />
    </div>
  )
}
