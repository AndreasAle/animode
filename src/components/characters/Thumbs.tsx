import { characters } from '@/data/characters'
import { useUI } from '@/store/ui'
import { pad } from '@/lib/format'

export default function Thumbs({ orientation }: { orientation: 'responsive' | 'row' }) {
  const index = useUI((s) => s.index)
  const setIndex = useUI((s) => s.setIndex)
  const cls = orientation === 'row' ? 'flex-row' : 'flex-row justify-center md:flex-col md:justify-start'
  return (
    <ul className={`flex gap-2 md:gap-3 ${cls}`} aria-label="Characters">
      {characters.map((c, i) => {
        const active = i === index
        return (
          <li key={c.id}>
            <button
              type="button"
              aria-label={`Select ${c.name}`}
              aria-current={active}
              onClick={() => setIndex(i)}
              className="group relative block h-[58px] w-[44px] overflow-hidden transition-all duration-500 md:h-[76px] md:w-[56px]"
              style={{
                outline: active ? '1.5px solid var(--ink)' : '1px solid color-mix(in srgb, var(--ink) 22%, transparent)',
                outlineOffset: 2,
                opacity: active ? 1 : 0.62,
                transform: active ? 'translateX(0)' : undefined,
                background: 'color-mix(in srgb, var(--ink) 5%, transparent)',
              }}
            >
              <img src={c.imageSm} alt="" loading="lazy" draggable={false} className="absolute inset-x-0 bottom-0 h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute left-1 top-0.5 text-[9px] font-bold" style={{ color: 'var(--ink)' }}>{pad(i + 1)}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
