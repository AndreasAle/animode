export default function Wordmark() {
  return (
    <div
      data-wordmark
      className="pointer-events-none absolute inset-x-0 flex justify-center"
      style={{ top: 'var(--wm)', zIndex: 1 }}
      aria-hidden
    >
      <div className="mask" style={{ lineHeight: 0.88, paddingBottom: '0.04em' }}>
        <span data-fit className="font-display inline-block whitespace-nowrap" style={{ color: '#f8f5ee', textShadow: '0 1px 0 rgba(0,0,0,0.04)', fontSize: '22vw' }}>
          {'ANIMODE'.split('').map((ch, i) => (
            <span key={i} data-l className="inline-block">{ch}</span>
          ))}
        </span>
      </div>
    </div>
  )
}
