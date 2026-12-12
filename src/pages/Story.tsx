import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { characters } from '@/data/characters'
import { gsap, dur, reducedMotion } from '@/lib/motion'
import { usePageTheme } from '@/hooks/usePageTheme'
import Footer from '@/components/layout/Footer'

const principles = [
  ['01', 'Character first', 'Every collection starts with a person, not a trend. We write the character, then cut the clothes.'],
  ['02', 'One silhouette, many layers', 'Oversized outerwear, relaxed trousers, deliberate footwear. Volume is the signature; restraint is the finish.'],
  ['03', 'Made to be worn', 'Heavy cottons, technical shells, honest wool. Garments that survive the commute and still look drawn.'],
  ['04', 'Quietly loud', 'One colour story per character. No logos shouting. The silhouette does the talking.'],
]

export default function Story() {
  usePageTheme()
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-hero] [data-l]', { yPercent: 110, stagger: 0.04, duration: dur(1.1), ease: 'expo.out', delay: 0.1 })
      if (reducedMotion()) return
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.to('[data-marquee]', { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '[data-marquee-wrap]', start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <>
      <main ref={root}>
        <section data-hero className="relative flex min-h-[100svh] flex-col justify-end px-[4vw] pb-14 pt-32">
          <p className="label mb-6" style={{ color: 'var(--ink-soft)' }}>Our Story</p>
          {['Wear your', 'character.'].map((line) => (
            <div key={line} className="mask">
              <h1 className="font-display text-[clamp(64px,15.5vw,300px)]">
                {line.split('').map((ch, i) => <span key={i} data-l className="inline-block">{ch === ' ' ? ' ' : ch}</span>)}
              </h1>
            </div>
          ))}
          <p className="mt-8 max-w-md text-[15px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
            ANIMODE is a fictional Tokyo-by-way-of-everywhere label that dresses the people we wish we'd met in the stories we love.
          </p>
        </section>

        <section className="grid gap-12 px-[4vw] py-28 md:grid-cols-[1fr_1.4fr]">
          <h2 data-reveal className="font-display text-[clamp(44px,6vw,100px)]">Clothes for the version of you that exists in the frame.</h2>
          <div data-reveal className="space-y-6 text-[17px] leading-relaxed md:pt-4">
            <p>We started with a simple question: what would a character wear if they had to live in the real world? Not a costume — clothing. Something with weight, texture and a point of view.</p>
            <p>So we design the other way round. First a name and a temperament, then a palette, then a silhouette. Shadow is cut from black twill and quiet confidence. Sunny is mustard nylon and loud optimism. Each outfit is a short story you can put on.</p>
            <p>The result is a collection of six, each complete from collar to sole, each designed so that any piece also works on its own with the rest of your wardrobe.</p>
          </div>
        </section>

        <section className="overflow-hidden py-10" data-marquee-wrap aria-hidden>
          <div data-marquee className="font-display flex w-max gap-10 whitespace-nowrap text-[clamp(80px,14vw,240px)]" style={{ color: 'color-mix(in srgb, var(--ink) 9%, transparent)' }}>
            {[...characters, ...characters].map((c, i) => <span key={i}>{c.name} —</span>)}
          </div>
        </section>

        <section className="px-[4vw] py-24">
          <p className="label mb-10" style={{ color: 'var(--ink-soft)' }}>Six characters</p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {characters.map((c, i) => (
              <figure key={c.id} data-reveal className={`relative overflow-hidden ${i % 2 ? 'lg:mt-16' : ''}`} style={{ background: c.theme.bg, aspectRatio: '3 / 5' }}>
                <img data-parallax src={c.imageSm} alt={c.alt} loading="lazy" className="absolute inset-x-0 bottom-0 h-[104%] w-full object-contain object-bottom" />
                <figcaption className="font-display absolute left-3 top-3 text-[28px]" style={{ color: c.theme.ink }}>{c.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="px-[4vw] py-24">
          <h2 data-reveal className="font-display text-[clamp(44px,7vw,120px)]">Four rules</h2>
          <ol className="mt-12 border-t" style={{ borderColor: 'var(--line)' }}>
            {principles.map(([n, t, d]) => (
              <li key={n} data-reveal className="grid gap-4 border-b py-8 md:grid-cols-[120px_1fr_1.2fr]" style={{ borderColor: 'var(--line)' }}>
                <span className="font-display text-4xl">{n}</span>
                <h3 className="font-display text-[clamp(28px,3vw,44px)]">{t}</h3>
                <p className="max-w-lg text-[15px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid place-items-center px-[4vw] py-32 text-center">
          <h2 data-reveal className="font-display text-[clamp(56px,10vw,180px)]">Choose yours</h2>
          <Link data-reveal to="/collection" className="btn-solid mt-10">Shop the collection</Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
