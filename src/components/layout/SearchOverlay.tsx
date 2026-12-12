import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { products } from '@/data/products'
import { characters } from '@/data/characters'
import { money } from '@/lib/format'
import { gsap, dur } from '@/lib/motion'

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    gsap.to(ref.current, { autoAlpha: open ? 1 : 0, duration: dur(0.3), ease: 'power2.out' })
    if (open) window.setTimeout(() => input.current?.focus(), 60)
    else setQ('')
  }, [open])

  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])

  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return products.slice(0, 6)
    return products.filter((p) => `${p.name} ${p.category} ${p.colorName} ${p.characterId}`.toLowerCase().includes(t)).slice(0, 8)
  }, [q])

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Search" inert={!open} className="fixed inset-0 z-[85] overflow-y-auto px-[6vw] pt-[calc(var(--safe-t)+20px)] pb-10" style={{ visibility: 'hidden', opacity: 0, background: 'var(--bg)', color: 'var(--ink)' }}>
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4 border-b pb-4" style={{ borderColor: 'var(--ink)' }}>
          <Search size={20} />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pieces, characters, colours" aria-label="Search products" className="font-display w-full bg-transparent text-[32px] outline-none placeholder:opacity-40 md:text-[48px]" />
          <button type="button" aria-label="Close search" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center"><X size={22} /></button>
        </div>
        <p className="label mt-6" style={{ color: 'var(--ink-soft)' }}>{q ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Suggested'}</p>
        <ul className="mt-3">
          {results.map((p) => (
            <li key={p.id}>
              <Link to={`/product/${p.id}`} onClick={onClose} className="flex items-center gap-4 border-b py-3 transition-opacity hover:opacity-70" style={{ borderColor: 'var(--line)' }}>
                <img src={p.image} alt="" className="h-16 w-16 object-cover" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold">{p.name}</span>
                  <span className="text-xs" style={{ color: 'var(--ink-soft)' }}>{characters.find((c) => c.id === p.characterId)?.name} · {p.category}</span>
                </span>
                <span className="text-sm font-semibold tabular-nums">{money(p.price)}</span>
              </Link>
            </li>
          ))}
          {results.length === 0 && <li className="py-8 text-sm" style={{ color: 'var(--ink-soft)' }}>Nothing matches “{q}”.</li>}
        </ul>
      </div>
    </div>
  )
}
