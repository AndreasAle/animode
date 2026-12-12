import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { characters } from '@/data/characters'
import { getProduct } from '@/data/products'
import { useUI } from '@/store/ui'
import { useCart } from '@/store/cart'
import { defaultSize } from '@/lib/sizes'
import { money, pad } from '@/lib/format'
import { useModeReveal } from '@/hooks/useModeReveal'
import NameStack from '@/components/animations/NameStack'
import ProductPanel from '@/components/products/ProductPanel'

export default function LookHUD() {
  const ref = useRef<HTMLDivElement>(null)
  const index = useUI((s) => s.index)
  const step = useUI((s) => s.step)
  const setIndex = useUI((s) => s.setIndex)
  const setMode = useUI((s) => s.setMode)
  const setDrawer = useUI((s) => s.setDrawer)
  const addMany = useCart((s) => s.addMany)
  useModeReveal(ref, 'look', 0.55)

  const c = characters[index]
  const total = c.productIds.reduce((n, id) => n + getProduct(id)!.price, 0)
  const prev = characters[(index + characters.length - 1) % characters.length]
  const next = characters[(index + 1) % characters.length]

  const addOutfit = () => {
    addMany(c.productIds.map((id) => ({ productId: id, size: defaultSize(getProduct(id)!) })))
    setDrawer(true)
  }

  return (
    <div ref={ref} data-hud="look" className="pointer-events-none absolute inset-0 z-[40]" style={{ color: 'var(--ink)' }}>
      {/* LEFT: index + editorial */}
      <div className="absolute left-[4vw] top-[calc(var(--safe-t)+84px)] hidden w-[min(24vw,360px)] md:block">
        <p data-r className="label" style={{ color: 'var(--ink-soft)' }}>Characters</p>
        <ol data-r className="pointer-events-auto mt-3 space-y-1">
          {characters.map((ch, i) => (
            <li key={ch.id}>
              <button type="button" onClick={() => setIndex(i)} aria-current={i === index} className="group flex items-baseline gap-3 text-left transition-opacity" style={{ opacity: i === index ? 1 : 0.45 }}>
                <span className="w-5 text-[10px] font-bold tabular-nums">{pad(i + 1)}</span>
                <span className="font-display text-[20px] leading-[1.1] tracking-wide">{ch.name}</span>
                <span className="h-px transition-all duration-500" style={{ width: i === index ? 28 : 0, background: 'var(--ink)' }} />
              </button>
            </li>
          ))}
        </ol>
        <div data-r className="mt-8">
          <p className="label" style={{ color: 'var(--ink-soft)' }}>{c.collection}</p>
        </div>
        <div data-r className="mt-2">
          <NameStack className="text-[clamp(56px,6.4vw,118px)]" />
        </div>
        <p data-r className="mt-4 text-[13px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{c.description}</p>
        <ul data-r className="mt-4 flex flex-wrap gap-2">
          {c.personality.map((t) => (
            <li key={t} className="label border px-2.5 py-1.5" style={{ borderColor: 'var(--line)', fontSize: 10 }}>{t}</li>
          ))}
        </ul>
      </div>

      {/* MOBILE header row */}
      <div className="absolute inset-x-[4vw] top-[calc(var(--safe-t)+78px)] flex items-start justify-between md:hidden">
        <div data-r>
          <p className="label" style={{ color: 'var(--ink-soft)' }}>{pad(index + 1)} / {pad(characters.length)}</p>
          <NameStack className="mt-1 text-[44px]" />
        </div>
        <div data-r className="pointer-events-auto flex items-center gap-2">
          <button type="button" aria-label="Previous character" className="grid h-11 w-11 place-items-center rounded-full border" style={{ borderColor: 'var(--ink)' }} onClick={() => step(-1)}><ArrowLeft size={16} /></button>
          <button type="button" aria-label="Next character" className="grid h-11 w-11 place-items-center rounded-full border" style={{ borderColor: 'var(--ink)' }} onClick={() => step(1)}><ArrowRight size={16} /></button>
        </div>
      </div>

      {/* RIGHT: shop the look (bottom sheet on mobile) */}
      <div
        className="pointer-events-auto absolute right-0 md:right-[3vw] md:top-[calc(var(--safe-t)+84px)] md:w-[min(26vw,380px)] md:min-w-[320px] md:bottom-[calc(var(--safe-b)+104px)] bottom-[calc(var(--safe-b)+72px)] left-0 md:left-auto h-[38vh] md:h-auto flex flex-col border-t md:border-0 px-[4vw] md:px-0 pt-3 md:pt-0 backdrop-blur-[8px] md:backdrop-blur-0 bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] md:bg-transparent"
        style={{ borderColor: 'var(--line)' }}
      >
        <div data-r className="flex items-baseline justify-between pb-2 md:pb-3">
          <h2 className="font-display text-[26px] leading-none tracking-wide md:text-[34px]">Shop the Look</h2>
          <span className="label" style={{ color: 'var(--ink-soft)' }}>{c.productIds.length} pieces</span>
        </div>
        <div data-scroll className="hide-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ProductPanel />
        </div>
      </div>

      {/* BOTTOM bar */}
      <div className="pointer-events-auto absolute inset-x-[4vw] flex items-center justify-between gap-3" style={{ bottom: 'calc(var(--safe-b) + 14px)' }}>
        <button data-r type="button" className="btn-line !px-3 md:!px-5" onClick={() => setMode('select')} aria-label="Back to Characters">
          <ArrowLeft size={14} /> <span className="hidden sm:inline">Back to Characters</span><span className="sm:hidden">Back</span>
        </button>

        <div data-r className="hidden items-center gap-5 md:flex">
          <button type="button" onClick={() => step(-1)} className="label flex items-center gap-2 transition-opacity hover:opacity-100" style={{ opacity: 0.6 }} aria-label={`Previous: ${prev.name}`}>
            <ArrowLeft size={14} /> {prev.name}
          </button>
          <ul className="flex items-center gap-2" aria-label="Characters">
            {characters.map((ch, i) => (
              <li key={ch.id}>
                <button type="button" aria-label={`Show ${ch.name}`} aria-current={i === index} onClick={() => setIndex(i)} className="block h-2 transition-all duration-500" style={{ width: i === index ? 32 : 8, background: i === index ? 'var(--ink)' : 'color-mix(in srgb, var(--ink) 35%, transparent)' }} />
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => step(1)} className="label flex items-center gap-2 transition-opacity hover:opacity-100" style={{ opacity: 0.6 }} aria-label={`Next: ${next.name}`}>
            {next.name} <ArrowRight size={14} />
          </button>
        </div>

        <div data-r className="flex items-center gap-3 md:gap-5">
          <p className="text-right leading-tight">
            <span className="label block" style={{ color: 'var(--ink-soft)', fontSize: 10 }}>Full outfit</span>
            <span className="text-[15px] font-bold tabular-nums">{money(total)}</span>
          </p>
          <button type="button" className="btn-solid !px-4 md:!px-6" onClick={addOutfit}>
            <span className="hidden sm:inline">Add Complete Outfit</span><span className="sm:hidden">Add Outfit</span>
          </button>
        </div>
      </div>
    </div>
  )
}
