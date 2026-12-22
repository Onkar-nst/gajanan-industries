/** Precision dial: a ring of tick marks, used as a recurring motif. */
export default function Dial({ ticks = 120, r = 48, len = [1.4, 3.2], every = 10, opacity = 0.16 }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r={r + 0.6} fill="none" stroke="currentColor" strokeOpacity={opacity * 0.7} strokeWidth="0.15" />
      {Array.from({ length: ticks }).map((_, n) => (
        <line
          key={n}
          x1="50" y1={50 - r} x2="50" y2={50 - r + (n % every === 0 ? len[1] : len[0])}
          stroke="currentColor" strokeWidth={n % every === 0 ? 0.3 : 0.15} strokeOpacity={n % every === 0 ? opacity * 2 : opacity}
          transform={`rotate(${(360 / ticks) * n} 50 50)`}
        />
      ))}
    </svg>
  )
}
