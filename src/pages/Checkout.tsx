import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProduct } from '@/data/products'
import { useCart, subtotal } from '@/store/cart'
import { money } from '@/lib/format'
import { gsap, dur } from '@/lib/motion'
import { usePageTheme } from '@/hooks/usePageTheme'
import Footer from '@/components/layout/Footer'

type Field = 'name' | 'email' | 'phone' | 'address' | 'city' | 'postal' | 'country'
type Values = Record<Field, string>

const empty: Values = { name: '', email: '', phone: '', address: '', city: '', postal: '', country: '' }

export const validate = (v: Values): Partial<Record<Field, string>> => {
  const e: Partial<Record<Field, string>> = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.phone && !/^[+()\d\s-]{7,20}$/.test(v.phone)) e.phone = 'Enter a valid phone number.'
  if (v.address.trim().length < 5) e.address = 'Enter your street address.'
  if (v.city.trim().length < 2) e.city = 'Enter your city.'
  if (!/^[A-Za-z0-9 -]{3,10}$/.test(v.postal.trim())) e.postal = 'Enter a valid postal code.'
  if (!v.country) e.country = 'Select a country.'
  return e
}

const labels: Record<Field, string> = { name: 'Full name', email: 'Email', phone: 'Phone (optional)', address: 'Street address', city: 'City', postal: 'Postal code', country: 'Country' }
const countries = ['Japan', 'United States', 'United Kingdom', 'Germany', 'France', 'Indonesia', 'Australia', 'Canada']

export default function Checkout() {
  usePageTheme()
  const lines = useCart((s) => s.lines)
  const clear = useCart((s) => s.clear)
  const [v, setV] = useState<Values>(empty)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [order, setOrder] = useState<{ id: string; total: number; email: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const sub = subtotal(lines)
  const shipping = sub > 0 ? (sub >= 400 ? 0 : 18) : 0
  const total = sub + shipping

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-in]', { y: 26, opacity: 0, stagger: 0.07, duration: dur(0.8), ease: 'power3.out' })
    }, root)
    return () => ctx.revert()
  }, [order])

  const set = (f: Field, val: string) => {
    setV((o) => ({ ...o, [f]: val }))
    if (errors[f]) setErrors((o) => ({ ...o, [f]: undefined }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    setBusy(true)
    window.setTimeout(() => {
      setOrder({ id: `AM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`, total, email: v.email })
      clear()
      setBusy(false)
    }, 900)
  }

  if (order) {
    return (
      <>
        <main ref={root} className="grid min-h-screen place-content-center gap-6 px-[4vw] pb-20 pt-32 text-center" data-testid="confirmation">
          <p data-in className="label" style={{ color: 'var(--ink-soft)' }}>Demo order confirmed — no payment was taken</p>
          <h1 data-in className="font-display text-[clamp(56px,11vw,180px)]">Thank you</h1>
          <p data-in className="mx-auto max-w-md text-[15px]" style={{ color: 'var(--ink-soft)' }}>Order <strong style={{ color: 'var(--ink)' }}>{order.id}</strong> · {money(order.total)}. A (pretend) confirmation is on its way to {order.email}.</p>
          <div data-in className="flex justify-center gap-3"><Link to="/" className="btn-solid">Back to characters</Link><Link to="/collection" className="btn-line">Keep browsing</Link></div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <main ref={root} className="px-[4vw] pt-[calc(var(--safe-t)+110px)]">
        <p data-in className="label" style={{ color: 'var(--ink-soft)' }}>Checkout</p>
        <h1 data-in className="font-display mt-2 text-[clamp(56px,9vw,150px)]">Checkout</h1>
        <p data-in role="note" className="mt-4 inline-block border px-3 py-2 text-xs font-semibold tracking-wide" style={{ borderColor: 'var(--ink)' }}>DEMONSTRATION CHECKOUT — no real payment is requested or processed.</p>

        {lines.length === 0 ? (
          <div className="grid place-items-center gap-4 py-24 text-center">
            <p className="font-display text-5xl">Your bag is empty</p>
            <Link to="/collection" className="btn-solid">Browse collection</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <form data-in onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Customer information">
              {(Object.keys(labels) as Field[]).map((f) => {
                const full = f === 'name' || f === 'address'
                return (
                  <div key={f} className={full ? 'sm:col-span-2' : ''}>
                    <label htmlFor={`f-${f}`} className="label block" style={{ fontSize: 10 }}>{labels[f]}</label>
                    {f === 'country' ? (
                      <select id={`f-${f}`} value={v[f]} onChange={(e) => set(f, e.target.value)} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `e-${f}` : undefined} className="mt-2 w-full border bg-transparent px-4 py-3.5 text-sm" style={{ borderColor: errors[f] ? 'var(--ink)' : 'var(--line)', color: 'var(--ink)' }}>
                        <option value="">Select…</option>{countries.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    ) : (
                      <input id={`f-${f}`} type={f === 'email' ? 'email' : 'text'} value={v[f]} onChange={(e) => set(f, e.target.value)} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `e-${f}` : undefined} autoComplete={({ name: 'name', email: 'email', phone: 'tel', address: 'street-address', city: 'address-level2', postal: 'postal-code' } as Record<string, string>)[f]} className="mt-2 w-full border bg-transparent px-4 py-3.5 text-sm outline-none focus:border-[var(--ink)]" style={{ borderColor: errors[f] ? 'var(--ink)' : 'var(--line)' }} />
                    )}
                    {errors[f] && <p id={`e-${f}`} role="alert" className="mt-1.5 text-xs font-bold">{errors[f]}</p>}
                  </div>
                )
              })}
              <div className="sm:col-span-2">
                <p className="label" style={{ fontSize: 10 }}>Payment</p>
                <p className="mt-2 border px-4 py-3.5 text-sm" style={{ borderColor: 'var(--line)', color: 'var(--ink-soft)' }}>Demo mode — no card details are collected.</p>
              </div>
              <button type="submit" disabled={busy} className="btn-solid sm:col-span-2 !py-5 disabled:opacity-60">{busy ? 'Placing demo order…' : `Place demo order — ${money(total)}`}</button>
            </form>

            <aside data-in aria-label="Order summary" className="h-fit border p-6" style={{ borderColor: 'var(--line)' }}>
              <h2 className="font-display text-3xl">Order summary</h2>
              <ul className="mt-4">
                {lines.map((l) => {
                  const p = getProduct(l.productId)!
                  return (
                    <li key={`${l.productId}-${l.size}`} className="grid grid-cols-[56px_1fr_auto] items-center gap-3 border-t py-3" style={{ borderColor: 'var(--line)' }}>
                      <img src={p.image} alt="" className="h-14 w-14 object-cover" />
                      <div><p className="text-[13px] font-semibold leading-tight">{p.name}</p><p className="text-[11px]" style={{ color: 'var(--ink-soft)' }}>Size {l.size} · Qty {l.qty}</p></div>
                      <p className="text-[13px] font-semibold tabular-nums">{money(p.price * l.qty)}</p>
                    </li>
                  )
                })}
              </ul>
              <dl className="mt-3 space-y-2 border-t pt-4 text-sm" style={{ borderColor: 'var(--line)' }}>
                <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{money(sub)}</dd></div>
                <div className="flex justify-between"><dt>Shipping</dt><dd className="tabular-nums">{shipping === 0 ? 'Free' : money(shipping)}</dd></div>
                <div className="flex justify-between text-lg font-bold"><dt>Total</dt><dd className="tabular-nums">{money(total)}</dd></div>
              </dl>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
