import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Plus } from 'lucide-react'
import { characters } from '@/data/characters'
import { getProduct } from '@/data/products'
import { defaultSize } from '@/lib/sizes'
import { money } from '@/lib/format'
import { gsap, dur } from '@/lib/motion'
import { useUI } from '@/store/ui'
import { useCart } from '@/store/cart'
import SizePicker from './SizePicker'

/** Compact product list for the Shop-the-Look scene. All six lists stay mounted and cross-animate. */
export default function ProductPanel() {
  const root = useRef<HTMLDivElement>(null)
  const index = useUI((s) => s.index)
  const add = useCart((s) => s.add)
  const [sizes, setSizes] = useState<Record<string, string>>({})
  const [added, setAdded] = useState<string | null>(null)

  useLayoutEffect(() => {
    const el = root.current!
    const lists = Array.from(el.querySelectorAll<HTMLElement>('[data-list]'))
    const rows = (i: number) => Array.from(lists[i].querySelectorAll('[data-row]'))
    let current = useUI.getState().index
    lists.forEach((l, i) => {
      gsap.set(l, { autoAlpha: i === current ? 1 : 0 })
    })
    const unsub = useUI.subscribe((s, p) => {
      if (s.index === p.index) return
      const out = current
      current = s.index
      gsap.killTweensOf([lists[out], lists[current], ...rows(out), ...rows(current)])
      gsap.to(rows(out), { y: -14 * s.dir, opacity: 0, duration: dur(0.3), stagger: 0.03, ease: 'power2.in', overwrite: true })
      gsap.to(lists[out], { autoAlpha: 0, duration: 0.01, delay: dur(0.38) })
      gsap.set(lists[current], { autoAlpha: 1 })
      gsap.fromTo(rows(current), { y: 22 * s.dir, opacity: 0 }, { y: 0, opacity: 1, duration: dur(0.8), stagger: 0.07, delay: dur(0.3), ease: 'power3.out', overwrite: true })
    })
    return () => {
      unsub()
      gsap.killTweensOf([...lists, ...lists.flatMap((_, i) => rows(i))])
    }
  }, [])

  const sizeOf = (id: string) => sizes[id] ?? defaultSize(getProduct(id)!)

  return (
    <div ref={root} className="grid">
      {characters.map((c, ci) => (
        <ul key={c.id} data-list className="col-start-1 row-start-1 flex flex-col" aria-hidden={ci !== index} inert={ci !== index}>
          {c.productIds.map((id) => {
            const p = getProduct(id)!
            const size = sizeOf(id)
            return (
              <li key={id} data-row className="grid grid-cols-[64px_1fr_auto] gap-x-3 gap-y-2 border-t py-3" style={{ borderColor: 'var(--line)' }}>
                <Link to={`/product/${p.id}`} className="block h-16 w-16 overflow-hidden" aria-label={`View ${p.name}`}>
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
                </Link>
                <div className="min-w-0">
                  <Link to={`/product/${p.id}`} className="block truncate text-[13px] font-semibold leading-tight hover:underline">{p.name}</Link>
                  <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-soft)' }}>{p.category} · {p.colorName}</p>
                </div>
                <p className="text-[13px] font-semibold tabular-nums">{money(p.price)}</p>
                <div className="col-span-2 col-start-2" data-no-drag>
                  <SizePicker compact sizes={p.sizes} value={size} onChange={(s) => setSizes((o) => ({ ...o, [id]: s }))} label={`Size for ${p.name}`} />
                </div>
                <button
                  type="button"
                  data-no-drag
                  aria-label={`Add ${p.name} size ${size} to bag`}
                  className="col-start-3 row-start-2 grid h-9 w-9 place-items-center self-end border transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                  style={{ borderColor: 'var(--ink)' }}
                  onClick={() => {
                    add(id, size)
                    setAdded(id)
                    window.setTimeout(() => setAdded((a) => (a === id ? null : a)), 1300)
                  }}
                >
                  {added === id ? <Check size={15} /> : <Plus size={15} />}
                </button>
              </li>
            )
          })}
        </ul>
      ))}
    </div>
  )
}
