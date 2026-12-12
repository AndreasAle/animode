import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { getProduct } from '@/data/products'
import { useCart, subtotal } from '@/store/cart'
import { useUI } from '@/store/ui'
import { money } from '@/lib/format'
import { gsap, dur } from '@/lib/motion'
import { lockScroll, unlockScroll } from '@/lib/scroll'

export default function CartDrawer() {
  const open = useUI((s) => s.drawerOpen)
  const setDrawer = useUI((s) => s.setDrawer)
  const lines = useCart((s) => s.lines)
  const setQty = useCart((s) => s.setQty)
  const remove = useCart((s) => s.remove)
  const panel = useRef<HTMLElement>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const opener = useRef<Element | null>(null)
  const mounted = useRef(false)

  useEffect(() => {
    gsap.set(panel.current, { xPercent: 105 })
    gsap.set(wrap.current, { autoAlpha: 0 })
  }, [])

  useEffect(() => {
    const p = panel.current
    const b = backdrop.current
    const w = wrap.current
    if (!p || !b || !w) return
    if (open) {
      opener.current = document.activeElement
      lockScroll()
      gsap.set(w, { autoAlpha: 1 })
      gsap.to(b, { opacity: 1, duration: dur(0.4), ease: 'power2.out', overwrite: true })
      gsap.to(p, { xPercent: 0, duration: dur(0.6), ease: 'power4.out', overwrite: true })
      gsap.fromTo(p.querySelectorAll('[data-item]'), { x: 30, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.06, duration: dur(0.6), delay: 0.15, ease: 'power3.out', overwrite: true })
      window.setTimeout(() => closeBtn.current?.focus(), 80)
    } else if (mounted.current) {
      unlockScroll()
      gsap.to(b, { opacity: 0, duration: dur(0.35), overwrite: true })
      gsap.to(p, { xPercent: 105, duration: dur(0.45), ease: 'power3.in', overwrite: true })
      gsap.set(w, { autoAlpha: 0, delay: dur(0.46) })
      ;(opener.current as HTMLElement | null)?.focus?.()
    }
    mounted.current = true
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setDrawer(false)
      if (e.key !== 'Tab' || !panel.current) return
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select'))
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setDrawer])

  const sub = subtotal(lines)

  return (
    <div ref={wrap} className="fixed inset-0 z-[100]" style={{ visibility: 'hidden' }} inert={!open}>
      <div ref={backdrop} className="absolute inset-0" style={{ background: 'rgba(12,10,8,0.5)', opacity: 0 }} onClick={() => setDrawer(false)} aria-hidden />
      <aside ref={panel} role="dialog" aria-modal="true" aria-label="Shopping bag" className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col" style={{ background: '#f1ede4', color: '#16140f', paddingBottom: 'var(--safe-b)' }}>
        <div className="flex items-center justify-between border-b px-6 py-5" style={{ borderColor: 'rgba(22,20,15,0.15)' }}>
          <h2 className="font-display text-[34px]">Your Bag <span className="text-[18px] opacity-50">({lines.reduce((n, l) => n + l.qty, 0)})</span></h2>
          <button ref={closeBtn} type="button" aria-label="Close bag" className="grid h-11 w-11 place-items-center" onClick={() => setDrawer(false)}><X size={22} /></button>
        </div>

        <div className="hide-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-6">
          {lines.length === 0 ? (
            <div className="grid h-full place-content-center gap-4 text-center">
              <p className="font-display text-4xl">Nothing here yet</p>
              <p className="text-sm opacity-60">Choose a character and wear their look.</p>
              <Link to="/collection" onClick={() => setDrawer(false)} className="btn-line mx-auto" style={{ ['--ink' as string]: '#16140f', ['--bg' as string]: '#f1ede4' }}>Browse collection</Link>
            </div>
          ) : (
            <ul>
              {lines.map((l) => {
                const p = getProduct(l.productId)!
                return (
                  <li key={`${l.productId}-${l.size}`} data-item className="grid grid-cols-[84px_1fr] gap-4 border-b py-5" style={{ borderColor: 'rgba(22,20,15,0.12)' }}>
                    <Link to={`/product/${p.id}`} onClick={() => setDrawer(false)}><img src={p.image} alt={p.name} className="h-[84px] w-[84px] object-cover" /></Link>
                    <div className="flex min-w-0 flex-col">
                      <div className="flex justify-between gap-3">
                        <p className="text-sm font-semibold leading-tight">{p.name}</p>
                        <p className="text-sm font-semibold tabular-nums">{money(p.price * l.qty)}</p>
                      </div>
                      <p className="mt-1 text-xs opacity-60">{p.colorName} · Size {l.size}</p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border" style={{ borderColor: 'rgba(22,20,15,0.3)' }}>
                          <button type="button" aria-label={`Decrease quantity of ${p.name}`} className="grid h-9 w-9 place-items-center" onClick={() => setQty(l.productId, l.size, l.qty - 1)}><Minus size={14} /></button>
                          <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">{l.qty}</span>
                          <button type="button" aria-label={`Increase quantity of ${p.name}`} className="grid h-9 w-9 place-items-center" onClick={() => setQty(l.productId, l.size, l.qty + 1)}><Plus size={14} /></button>
                        </div>
                        <button type="button" className="text-xs font-semibold tracking-wider uppercase underline underline-offset-4" onClick={() => remove(l.productId, l.size)}>Remove</button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t px-6 py-5" style={{ borderColor: 'rgba(22,20,15,0.15)' }}>
            <div className="flex items-baseline justify-between">
              <span className="label">Subtotal</span>
              <span className="text-xl font-bold tabular-nums">{money(sub)}</span>
            </div>
            <p className="mt-1 text-xs opacity-60">Demo store — shipping and taxes are not calculated.</p>
            <Link to="/checkout" onClick={() => setDrawer(false)} className="mt-4 flex w-full items-center justify-center gap-3 py-4 text-[11px] font-bold tracking-[0.2em] uppercase" style={{ background: '#16140f', color: '#f1ede4' }}>
              Checkout (demo)
            </Link>
          </div>
        )}
      </aside>
    </div>
  )
}
