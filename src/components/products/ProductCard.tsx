import { Link } from 'react-router-dom'
import type { Product } from '@/types'
import { characters } from '@/data/characters'
import { money } from '@/lib/format'

export default function ProductCard({ p }: { p: Product }) {
  const ch = characters.find((c) => c.id === p.characterId)!
  return (
    <Link to={`/product/${p.id}`} data-card className="group block">
      <div className="relative aspect-[4/5] overflow-hidden" style={{ background: ch.theme.bg }}>
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease)] group-hover:scale-[1.05]" />
        <span className="label absolute left-3 top-3" style={{ color: ch.theme.ink, fontSize: 10 }}>{ch.name}</span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold leading-tight group-hover:underline underline-offset-4">{p.name}</p>
          <p className="mt-1 flex items-center gap-2 text-[11px]" style={{ color: 'var(--ink-soft)' }}>
            <span className="inline-block h-2.5 w-2.5 rounded-full border" style={{ background: p.colorHex, borderColor: 'var(--line)' }} />{p.category} · {p.colorName}
          </p>
        </div>
        <p className="text-[13px] font-semibold tabular-nums">{money(p.price)}</p>
      </div>
    </Link>
  )
}
