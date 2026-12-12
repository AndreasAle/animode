import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t px-[4vw] pb-8 pt-14" style={{ borderColor: 'var(--line)' }}>
      <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-[56px] leading-none">ANIMODE</p>
          <p className="mt-3 max-w-xs text-sm" style={{ color: 'var(--ink-soft)' }}>Wear your character. Anime-inspired luxury streetwear.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <span className="label mb-1" style={{ color: 'var(--ink-soft)' }}>Explore</span>
          <Link to="/" className="hover:underline">Characters</Link>
          <Link to="/collection" className="hover:underline">Collection</Link>
          <Link to="/story" className="hover:underline">Our Story</Link>
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <span className="label mb-1" style={{ color: 'var(--ink-soft)' }}>Demo store</span>
          <span>No real payments</span>
          <span>Portfolio project</span>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <span className="label mb-1" style={{ color: 'var(--ink-soft)' }}>Stack</span>
          <span>React · TypeScript · GSAP</span>
          <span>Lenis · Zustand · Tailwind</span>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t pt-5 text-[11px] tracking-wide" style={{ borderColor: 'var(--line)', color: 'var(--ink-soft)' }}>
        <span>© 2026 ANIMODE — fictional brand for demonstration.</span>
        <span>Designed &amp; Developed by Andreas.</span>
      </div>
    </footer>
  )
}
