import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { useUI } from '@/store/ui'
import { useModeReveal } from '@/hooks/useModeReveal'

export default function LandingHUD() {
  const ref = useRef<HTMLDivElement>(null)
  const setMode = useUI((s) => s.setMode)
  useModeReveal(ref, 'landing', 0.5)

  return (
    <div ref={ref} data-landing-hud className="pointer-events-none absolute inset-0 z-[40]">
      <div data-r className="absolute left-[4vw] top-[calc(var(--safe-t)+88px)] max-w-[15rem] md:top-auto md:bottom-[5vh]">
        <p className="label" style={{ color: 'var(--ink)' }}>Wear Your Character</p>
        <p className="mt-2 hidden text-[13px] leading-snug md:block" style={{ color: 'var(--ink-soft)' }}>
          Six characters. Six outfits. Anime-inspired luxury streetwear, cut for the real world.
        </p>
      </div>

      <div className="absolute inset-x-0 flex justify-center" style={{ bottom: 'calc(var(--safe-b) + 4.5vh)' }}>
        <button data-r type="button" className="btn-line pointer-events-auto bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] backdrop-blur-[2px]" onClick={() => setMode('select')}>
          Explore Characters <ArrowDown size={14} strokeWidth={2.2} />
        </button>
      </div>

      <p data-r className="absolute bottom-[5vh] right-[4vw] hidden text-right text-[11px] tracking-[0.18em] uppercase md:block" style={{ color: 'var(--ink-soft)' }}>
        Collection 01–06<br />Season 2026
      </p>
    </div>
  )
}
