import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { characters } from '@/data/characters'
import { products } from '@/data/products'
import type { Category, CharacterId, ColorFamily } from '@/types'
import { gsap, dur, ScrollTrigger } from '@/lib/motion'
import { usePageTheme } from '@/hooks/usePageTheme'
import ProductCard from '@/components/products/ProductCard'
import Footer from '@/components/layout/Footer'

const categories: Category[] = ['Outerwear', 'Tops', 'Bottoms', 'Footwear']
const colorFamilies: { name: ColorFamily; hex: string }[] = [
  { name: 'Black', hex: '#1c1c1e' }, { name: 'Grey', hex: '#6b6e72' }, { name: 'Cream', hex: '#e5dcc3' }, { name: 'Brown', hex: '#7b5a3c' },
  { name: 'Yellow', hex: '#e0a91d' }, { name: 'Pink', hex: '#e0307a' }, { name: 'Green', hex: '#1f7a3a' }, { name: 'Blue', hex: '#4a73a6' },
]
const bands = [
  { id: 'all', label: 'Any price', test: () => true },
  { id: 'u150', label: 'Under $150', test: (n: number) => n < 150 },
  { id: '150-300', label: '$150 – $300', test: (n: number) => n >= 150 && n <= 300 },
  { id: 'o300', label: 'Over $300', test: (n: number) => n > 300 },
]

const chip = (on: boolean) => ({ borderColor: on ? 'var(--ink)' : 'var(--line)', background: on ? 'var(--ink)' : 'transparent', color: on ? 'var(--bg)' : 'var(--ink)' })

export default function Collection() {
  usePageTheme()
  const [character, setCharacter] = useState<CharacterId | 'all'>('all')
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [color, setColor] = useState<ColorFamily | 'all'>('all')
  const [band, setBand] = useState('all')
  const [sort, setSort] = useState<'featured' | 'low' | 'high'>('featured')
  const grid = useRef<HTMLDivElement>(null)

  const list = useMemo(() => {
    const b = bands.find((x) => x.id === band)!
    const r = products.filter((p) => (character === 'all' || p.characterId === character) && (category === 'all' || p.category === category) && (color === 'all' || p.colorFamily === color) && b.test(p.price))
    if (sort === 'low') return [...r].sort((a, c) => a.price - c.price)
    if (sort === 'high') return [...r].sort((a, c) => c.price - a.price)
    return r
  }, [character, category, color, band, sort])

  useLayoutEffect(() => {
    const el = grid.current!
    const cards = Array.from(el.querySelectorAll('[data-card]'))
    const ctx = gsap.context(() => {
      gsap.set(cards, { opacity: 0, y: 40 })
      ScrollTrigger.batch(cards, {
        start: 'top 92%',
        once: true,
        onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: dur(0.9), stagger: 0.07, ease: 'power3.out', overwrite: true }),
      })
    }, el)
    return () => ctx.revert()
  }, [list])

  const reset = () => { setCharacter('all'); setCategory('all'); setColor('all'); setBand('all') }
  const active = character !== 'all' || category !== 'all' || color !== 'all' || band !== 'all'

  return (
    <>
      <main className="px-[4vw] pt-[calc(var(--safe-t)+120px)]">
        <p className="label" style={{ color: 'var(--ink-soft)' }}>The Collection · SS 2026</p>
        <h1 className="font-display mt-3 text-[clamp(72px,14vw,240px)]">Collection</h1>
        <p className="mt-4 max-w-md text-sm" style={{ color: 'var(--ink-soft)' }}>Twenty pieces across six characters. Filter by who wears it, what it is, what colour it is, or what it costs.</p>

        <section aria-label="Filters" className="mt-12 space-y-5 border-y py-6" style={{ borderColor: 'var(--line)' }}>
          <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="label mb-3 block w-full" style={{ color: 'var(--ink-soft)' }}>Character</legend>
            {(['all', ...characters.map((c) => c.id)] as const).map((id) => (
              <button key={id} type="button" aria-pressed={character === id} onClick={() => setCharacter(id as CharacterId | 'all')} className="label border px-4 py-2.5 transition-colors" style={chip(character === id)}>{id === 'all' ? 'All' : characters.find((c) => c.id === id)!.name}</button>
            ))}
          </fieldset>
          <div className="grid gap-5 md:grid-cols-3">
            <fieldset className="flex flex-wrap gap-2">
              <legend className="label mb-3 block w-full" style={{ color: 'var(--ink-soft)' }}>Category</legend>
              {(['all', ...categories] as const).map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c as Category | 'all')} className="label border px-3 py-2 transition-colors" style={chip(category === c)}>{c === 'all' ? 'All' : c}</button>
              ))}
            </fieldset>
            <fieldset>
              <legend className="label mb-3 block w-full" style={{ color: 'var(--ink-soft)' }}>Colour {color !== 'all' && `· ${color}`}</legend>
              <div className="flex flex-wrap gap-2.5">
                <button type="button" aria-pressed={color === 'all'} onClick={() => setColor('all')} className="label h-8 border px-3 transition-colors" style={chip(color === 'all')}>All</button>
                {colorFamilies.map((c) => (
                  <button key={c.name} type="button" aria-label={c.name} aria-pressed={color === c.name} onClick={() => setColor(c.name)} className="h-8 w-8 rounded-full border-2 transition-transform hover:scale-110" style={{ background: c.hex, borderColor: color === c.name ? 'var(--ink)' : 'transparent', outline: '1px solid var(--line)', outlineOffset: color === c.name ? 2 : 0 }} />
                ))}
              </div>
            </fieldset>
            <div className="flex flex-wrap gap-4">
              <label className="label block flex-1" style={{ color: 'var(--ink-soft)' }}>Price
                <select value={band} onChange={(e) => setBand(e.target.value)} className="mt-3 block w-full border bg-transparent px-3 py-2.5 text-[12px] normal-case tracking-normal" style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}>
                  {bands.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
                </select>
              </label>
              <label className="label block flex-1" style={{ color: 'var(--ink-soft)' }}>Sort
                <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="mt-3 block w-full border bg-transparent px-3 py-2.5 text-[12px] normal-case tracking-normal" style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}>
                  <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
                </select>
              </label>
            </div>
          </div>
        </section>

        <div className="mt-6 flex items-center justify-between">
          <p className="label" role="status">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
          {active && <button type="button" className="label underline underline-offset-4" onClick={reset}>Clear filters</button>}
        </div>

        <div ref={grid} className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4" data-testid="product-grid">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        {list.length === 0 && (
          <div className="grid place-items-center gap-4 py-24 text-center">
            <p className="font-display text-5xl">No match</p>
            <p className="text-sm" style={{ color: 'var(--ink-soft)' }}>Try removing a filter.</p>
            <button type="button" className="btn-line" onClick={reset}>Clear filters</button>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
