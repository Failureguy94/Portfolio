import { Poster } from './Poster'

// [x, open, close, high, low] in poster units (y grows downward)
const candles = [
  [52, 318, 290, 280, 330],
  [92, 292, 306, 284, 316],
  [132, 304, 262, 252, 312],
  [172, 262, 276, 250, 290],
  [212, 274, 228, 218, 282],
  [252, 228, 244, 214, 254],
  [292, 242, 196, 184, 250],
  [332, 196, 160, 150, 206],
]

export function CandlesPoster({ id, alt }) {
  return (
    <Poster id={id} alt={alt} bg="var(--color-mustard)">
      {/* grid */}
      {[150, 210, 270, 330].map((y) => (
        <path key={y} d={`M28 ${y} H372`} stroke="var(--color-ink)" strokeWidth="1" strokeDasharray="2 8" opacity="0.45" />
      ))}
      {/* candles: up days hollow, down days filled */}
      <g filter="url(#rough)">
        {candles.map(([x, open, close, high, low]) => {
          const up = close < open
          const top = Math.min(open, close)
          return (
            <g key={x}>
              <line x1={x} y1={high} x2={x} y2={low} stroke="var(--color-ink)" strokeWidth="3" />
              <rect
                x={x - 11}
                y={top}
                width="22"
                height={Math.max(6, Math.abs(close - open))}
                fill={up ? 'var(--color-paper)' : 'var(--color-ink)'}
                stroke="var(--color-ink)"
                strokeWidth="3"
              />
            </g>
          )
        })}
      </g>
      {/* the backtest's equity curve */}
      <path
        d="M40 356 C90 346 110 318 150 322 S220 290 250 280 S320 226 360 196"
        stroke="var(--color-bass)"
        strokeWidth="4"
        fill="none"
        strokeDasharray="2 10"
        strokeLinecap="round"
        className="dash-flow"
      />
      {[
        [150, 322],
        [250, 280],
        [360, 196],
      ].map(([x, y], i) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="6"
          fill="var(--color-bass)"
          stroke="var(--color-ink)"
          strokeWidth="2.5"
          className="ping"
          style={{ '--d': `${i * 0.4}s` }}
        />
      ))}
      {/* the bad month: a bell curve with its left tail shaded (value at risk) */}
      <g transform="translate(200 438)">
        <path d="M-150 0 C-90 0 -60 -62 0 -62 S90 0 150 0" fill="none" stroke="var(--color-ink)" strokeWidth="3" />
        <path d="M-150 0 C-118 0 -100 -10 -86 -22 L-86 0 Z" fill="var(--color-bass)" />
        <line x1="-86" y1="-30" x2="-86" y2="8" stroke="var(--color-ink)" strokeWidth="2.5" />
      </g>
      <path d="M24 438 H376" stroke="var(--color-ink)" strokeWidth="2.5" />
      <text x="24" y="484" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="var(--color-ink)">
        VaR 95%
      </text>
      <text x="376" y="484" textAnchor="end" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="var(--color-ink)">
        PAPER ONLY
      </text>
    </Poster>
  )
}
