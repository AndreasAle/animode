import { useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { characters } from '@/data/characters'
import { useUI } from '@/store/ui'
import { pad } from '@/lib/format'
import { useModeReveal } from '@/hooks/useModeReveal'
import NameStack from '@/components/animations/NameStack'
import Thumbs from './Thumbs'

export default function SelectHUD() {
  const ref = useRef<HTMLDivElement>(null)
  const index = useUI((s) => s.index)
  const step = useUI((s) => s.step)
  const setMode = useUI((s) => s.setMode)
  useModeReveal(ref, 'select', 0.45)
  const c = characters[index]

  return (
    <div ref={ref} data-hud="select" className="pointer-events-none absolute inset-0 z-[40]">
      <div className="absolute left-[4vw] right-[4vw] md:right-auto" style={{ bottom: 'calc(var(--safe-b) + 84px)' }}>
        <div className="md:bottom-0 md:static">
          <p data-r className="label mb-2 flex items-center gap-3" style={{ color: 'var(--ink)' }}>
            <span aria-label={`Character ${index + 1} of ${characters.length}`}>{pad(index + 1)} / {pad(characters.length)}</span>
            <span className="h-px w-8" style={{ background: 'var(--ink)' }} />
            <span style={{ color: 'var(--ink-soft)' }}>{c.collection.split('—')[1]?.trim()}</span>
          </p>
          <div data-r>
            <NameStack className="text-[clamp(60px,17vw,76px)] md:text-[clamp(90px,10.5vw,200px)]" />
          </div>
          <p data-r className="mt-3 hidden max-w-[24rem] text-[12px] leading-snug md:block" style={{ color: 'var(--ink-soft)' }}>
            <span className="label mr-2" style={{ color: 'var(--ink)' }}>Outfit</span>{c.outfit}
          </p>
          <button data-r type="button" className="btn-solid pointer-events-auto mt-4 md:mt-6" onClick={() => setMode('look')}>
            Shop This Look <ArrowUpRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <div data-r className="pointer-events-auto absolute inset-x-0 bottom-[calc(var(--safe-b)+14px)] px-[4vw] md:inset-x-auto md:bottom-auto md:right-[3vw] md:top-1/2 md:-translate-y-1/2 md:px-0">
        <Thumbs orientation="responsive" />
      </div>

      <div data-r className="pointer-events-auto absolute right-[4vw] top-[calc(var(--safe-t)+88px)] flex items-center gap-2 md:top-auto md:bottom-[5vh] md:right-[3vw]">
        <button type="button" aria-label="Previous character" className="grid h-11 w-11 place-items-center rounded-full border transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]" style={{ borderColor: 'var(--ink)' }} onClick={() => step(-1)}>
          <ArrowLeft size={16} />
        </button>
        <button type="button" aria-label="Next character" className="grid h-11 w-11 place-items-center rounded-full border transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]" style={{ borderColor: 'var(--ink)' }} onClick={() => step(1)}>
          <ArrowRight size={16} />
        </button>
      </div>

      <p data-r className="absolute bottom-[5vh] left-1/2 hidden -translate-x-1/2 text-[10px] tracking-[0.24em] uppercase md:block" style={{ color: 'var(--ink-soft)' }}>
        Scroll · Drag · Arrow keys
      </p>
    </div>
  )
}
