interface Props {
  sizes: string[]
  value: string
  onChange: (s: string) => void
  compact?: boolean
  label?: string
}

export default function SizePicker({ sizes, value, onChange, compact, label = 'Size' }: Props) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
      {sizes.map((s) => {
        const on = s === value
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(s)}
            className={`${compact ? 'h-7 min-w-7 px-1.5 text-[10px]' : 'h-11 min-w-11 px-3 text-xs'} border font-semibold tracking-wider transition-colors`}
            style={{ borderColor: on ? 'var(--ink)' : 'var(--line)', background: on ? 'var(--ink)' : 'transparent', color: on ? 'var(--bg)' : 'var(--ink)' }}
          >
            {s}
          </button>
        )
      })}
    </div>
  )
}
