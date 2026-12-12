import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { gsap, dur } from '@/lib/motion'
import { useUI } from '@/store/ui'
import { useCart, itemCount } from '@/store/cart'
import type { Mode } from '@/types'
import SearchOverlay from './SearchOverlay'
import AccountModal from './AccountModal'

const linkCls = 'label relative py-2 transition-opacity hover:opacity-100'

export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const setMode = useUI((s) => s.setMode)
  const mode = useUI((s) => s.mode)
  const setDrawer = useUI((s) => s.setDrawer)
  const count = useCart((s) => itemCount(s.lines))
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [account, setAccount] = useState(false)
  const bag = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const home = pathname === '/'
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (bag.current && count > 0) gsap.fromTo(bag.current, { scale: 1.25 }, { scale: 1, duration: dur(0.5), ease: 'back.out(3)' })
  }, [count])

  useEffect(() => {
    const el = menuRef.current
    if (!el) return
    gsap.to(el, { autoAlpha: menu ? 1 : 0, duration: dur(0.35), ease: 'power2.out' })
    if (menu) gsap.fromTo(el.querySelectorAll('[data-m]'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: dur(0.7), ease: 'power3.out', delay: 0.1 })
  }, [menu])

  useEffect(() => setMenu(false), [pathname])

  const goHome = (m: Mode) => {
    setMenu(false)
    setMode(m)
    if (!home) navigate('/')
  }

  const active = (m: Mode) => home && mode === m

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[70] ${home ? '' : 'backdrop-blur-md'}`} style={{ color: 'var(--ink)', paddingTop: 'var(--safe-t)', background: home ? 'transparent' : 'color-mix(in srgb, var(--bg) 80%, transparent)' }}>
        <div className="mx-auto flex h-[72px] items-center justify-between px-[4vw]">
          <Link to="/" onClick={() => setMode('landing')} data-intro aria-label="ANIMODE — home" className="font-display text-[28px] leading-none tracking-[0.04em]">
            ANIMODE
          </Link>

          <nav data-intro aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
            <button type="button" className={linkCls} style={{ opacity: active('select') ? 1 : 0.62 }} onClick={() => goHome('select')} aria-current={active('select') ? 'page' : undefined}>Characters</button>
            <NavLink to="/collection" className={linkCls} style={({ isActive }) => ({ opacity: isActive ? 1 : 0.62 })}>Collection</NavLink>
            <button type="button" className={linkCls} style={{ opacity: active('look') ? 1 : 0.62 }} onClick={() => goHome('look')} aria-current={active('look') ? 'page' : undefined}>Shop the Look</button>
            <NavLink to="/story" className={linkCls} style={({ isActive }) => ({ opacity: isActive ? 1 : 0.62 })}>Our Story</NavLink>
          </nav>

          <div data-intro className="flex items-center gap-1 sm:gap-2">
            <button type="button" aria-label="Search" className="grid h-11 w-11 place-items-center" onClick={() => setSearch(true)}><Search size={19} strokeWidth={1.8} /></button>
            <button type="button" aria-label="Account" className="hidden h-11 w-11 place-items-center sm:grid" onClick={() => setAccount(true)}><User size={19} strokeWidth={1.8} /></button>
            <button ref={bag} type="button" aria-label={`Shopping bag, ${count} items`} className="relative grid h-11 w-11 place-items-center" onClick={() => setDrawer(true)}>
              <ShoppingBag size={19} strokeWidth={1.8} />
              {count > 0 && <span className="absolute right-1 top-1.5 grid h-4 min-w-4 place-items-center px-1 text-[9px] font-bold" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>{count}</span>}
            </button>
            <button type="button" aria-label="Open menu" aria-expanded={menu} className="grid h-11 w-11 place-items-center lg:hidden" onClick={() => setMenu(true)}><Menu size={20} strokeWidth={1.8} /></button>
          </div>
        </div>
      </header>

      {/* mobile / tablet full-screen menu */}
      <div ref={menuRef} className="fixed inset-0 z-[80] flex flex-col justify-between px-[6vw] pb-10 pt-[calc(var(--safe-t)+20px)]" style={{ visibility: 'hidden', opacity: 0, background: 'var(--bg)', color: 'var(--ink)' }} role="dialog" aria-modal="true" aria-label="Menu" inert={!menu}>
        <div className="flex items-center justify-between">
          <span className="font-display text-[28px]">ANIMODE</span>
          <button type="button" aria-label="Close menu" className="grid h-11 w-11 place-items-center" onClick={() => setMenu(false)}><X size={22} /></button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {[
            ['Characters', () => goHome('select')],
            ['Collection', () => navigate('/collection')],
            ['Shop the Look', () => goHome('look')],
            ['Our Story', () => navigate('/story')],
          ].map(([label, fn]) => (
            <button key={label as string} data-m type="button" className="font-display text-left text-[13vw] leading-[1] sm:text-[9vw]" onClick={fn as () => void}>{label as string}</button>
          ))}
        </nav>
        <div data-m className="flex gap-6 label">
          <button type="button" onClick={() => { setMenu(false); setAccount(true) }}>Account</button>
          <button type="button" onClick={() => { setMenu(false); setDrawer(true) }}>Bag ({count})</button>
        </div>
      </div>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
      <AccountModal open={account} onClose={() => setAccount(false)} />
    </>
  )
}
