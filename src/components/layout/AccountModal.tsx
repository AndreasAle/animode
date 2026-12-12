import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { gsap, dur } from '@/lib/motion'

const KEY = 'animode-demo-member'

export default function AccountModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [member, setMember] = useState<string | null>(() => localStorage.getItem(KEY))
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')

  useEffect(() => {
    gsap.to(ref.current, { autoAlpha: open ? 1 : 0, duration: dur(0.3) })
    gsap.to(ref.current?.firstElementChild ?? null, { y: open ? 0 : 24, duration: dur(0.5), ease: 'power3.out' })
  }, [open])

  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email address.')
    localStorage.setItem(KEY, email)
    setMember(email)
    setErr('')
  }

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Account" inert={!open} className="fixed inset-0 z-[85] grid place-items-center px-4" style={{ visibility: 'hidden', opacity: 0, background: 'rgba(10,10,8,0.5)' }} onClick={onClose}>
      <div className="relative w-full max-w-md p-8" style={{ background: 'var(--bg)', color: 'var(--ink)' }} onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center" onClick={onClose}><X size={20} /></button>
        <p className="label" style={{ color: 'var(--ink-soft)' }}>Demo account · no data leaves this browser</p>
        <h2 className="font-display mt-3 text-5xl">{member ? 'Welcome back' : 'Join ANIMODE'}</h2>
        {member ? (
          <div className="mt-6 space-y-4">
            <p className="text-sm">Signed in as <strong>{member}</strong>.</p>
            <button type="button" className="btn-line" onClick={() => { localStorage.removeItem(KEY); setMember(null) }}>Sign out</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            <label className="block text-xs font-semibold tracking-wider uppercase">Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full border bg-transparent px-4 py-3 text-sm font-normal normal-case outline-none focus:border-[var(--ink)]" style={{ borderColor: 'var(--line)' }} autoComplete="email" />
            </label>
            {err && <p role="alert" className="text-xs font-semibold">{err}</p>}
            <button className="btn-solid w-full" type="submit">Continue (demo)</button>
          </form>
        )}
      </div>
    </div>
  )
}
