import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { getProduct, products } from '@/data/products'
import { characters } from '@/data/characters'
import { defaultSize } from '@/lib/sizes'
import { money } from '@/lib/format'
import { gsap, dur } from '@/lib/motion'
import { usePageTheme } from '@/hooks/usePageTheme'
import { useCart } from '@/store/cart'
import { useUI } from '@/store/ui'
import SizePicker from '@/components/products/SizePicker'
import ProductCard from '@/components/products/ProductCard'
import Footer from '@/components/layout/Footer'
import { NEUTRAL } from '@/lib/color'

export default function Product() {
  const { id } = useParams()
  const p = id ? getProduct(id) : undefined
  const ch = characters.find((c) => c.id === p?.characterId)
  usePageTheme(ch ? ch.theme : NEUTRAL)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [err, setErr] = useState(false)
  const add = useCart((s) => s.add)
  const setDrawer = useUI((s) => s.setDrawer)
  const setIndex = useUI((s) => s.setIndex)
  const setMode = useUI((s) => s.setMode)
  const navigate = useNavigate()
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => { if (p) { setSize(defaultSize(p)); setQty(1); setErr(false) } }, [p])

  useLayoutEffect(() => {
    if (!p) return
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-img]', { clipPath: 'inset(0 0 100% 0)', duration: dur(1.1), ease: 'expo.out' })
      gsap.from('[data-hero-img] img', { scale: 1.2, duration: dur(1.4), ease: 'expo.out' })
      gsap.from('[data-info] > *', { y: 28, opacity: 0, stagger: 0.07, duration: dur(0.8), delay: 0.2, ease: 'power3.out' })
    }, root)
    return () => ctx.revert()
  }, [p])

  if (!p || !ch) {
    return (
      <main className="grid min-h-screen place-content-center gap-4 px-[4vw] text-center">
        <h1 className="font-display text-7xl">Not found</h1>
        <Link to="/collection" className="btn-line mx-auto">Back to collection</Link>
      </main>
    )
  }

  const related = [...products.filter((x) => x.characterId === p.characterId && x.id !== p.id), ...products.filter((x) => x.characterId !== p.characterId && x.category === p.category)].slice(0, 4)

  const submit = () => {
    if (!size) return setErr(true)
    add(p.id, size, qty)
    setDrawer(true)
  }

  const wornBy = () => {
    setIndex(characters.indexOf(ch))
    setMode('look')
    navigate('/')
  }

  return (
    <>
      <main ref={root} className="px-[4vw] pt-[calc(var(--safe-t)+100px)]">
        <nav aria-label="Breadcrumb" className="label mb-6 flex gap-2" style={{ color: 'var(--ink-soft)' }}>
          <Link to="/collection" className="hover:underline">Collection</Link><span>/</span><span>{ch.name}</span><span>/</span><span style={{ color: 'var(--ink)' }}>{p.name}</span>
        </nav>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div data-hero-img className="relative aspect-[4/5] overflow-hidden lg:max-h-[78vh] lg:w-full" style={{ background: ch.theme.deep }}>
            <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
          </div>
          <div data-info className="lg:pt-6">
            <p className="label" style={{ color: 'var(--ink-soft)' }}>{p.category} · {ch.collection.split('—')[0]}</p>
            <h1 className="font-display mt-3 text-[clamp(44px,6vw,92px)]">{p.name}</h1>
            <p className="mt-4 text-2xl font-bold tabular-nums">{money(p.price)}</p>
            <p className="mt-5 flex items-center gap-2 text-sm"><span className="inline-block h-4 w-4 rounded-full border" style={{ background: p.colorHex, borderColor: 'var(--line)' }} />{p.colorName}</p>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{p.description}</p>

            <div className="mt-8">
              <p className="label mb-3">Size {err && <span role="alert" className="ml-2 font-bold">— select a size</span>}</p>
              <SizePicker sizes={p.sizes} value={size} onChange={(s) => { setSize(s); setErr(false) }} label={`Size for ${p.name}`} />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center border" style={{ borderColor: 'var(--ink)' }} aria-label="Quantity">
                <button type="button" aria-label="Decrease quantity" className="grid h-12 w-12 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={15} /></button>
                <span className="w-10 text-center text-sm font-bold tabular-nums" data-testid="qty">{qty}</span>
                <button type="button" aria-label="Increase quantity" className="grid h-12 w-12 place-items-center" onClick={() => setQty((q) => Math.min(10, q + 1))}><Plus size={15} /></button>
              </div>
              <button type="button" className="btn-solid h-12 flex-1 !px-8" onClick={submit}>Add to bag — {money(p.price * qty)}</button>
            </div>

            <ul className="mt-10 border-t" style={{ borderColor: 'var(--line)' }}>
              {p.details.map((d) => <li key={d} className="border-b py-3 text-sm" style={{ borderColor: 'var(--line)' }}>{d}</li>)}
            </ul>
            <button type="button" className="btn-line mt-8" onClick={wornBy}>See the full {ch.name} look</button>
          </div>
        </div>

        <section className="mt-28" aria-labelledby="rel">
          <h2 id="rel" className="font-display text-[clamp(44px,6vw,96px)]">You may also wear</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
