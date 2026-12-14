import { Poster } from './Poster'

// balanced stones, bottom to top: [cx, cy, rx, ry]
const stones = [
  [148, 404, 86, 30],
  [154, 350, 66, 26],
  [144, 304, 50, 22],
  [152, 266, 34, 17],
]

export function CairnPoster({ id, alt }) {
  return (
    <Poster id={id} alt={alt} bg="var(--color-bass)">
      {/* moon: bedtime hours */}
      <g filter="url(#rough)">
        <circle cx="82" cy="92" r="34" fill="var(--color-paper)" />
        <circle cx="98" cy="82" r="30" fill="var(--color-bass)" />
      </g>
      {/* phone with the pause before opening an app */}
      <g transform="translate(290 220) rotate(8)">
        <g className="anim bob" style={{ animationDuration: '5s' }}>
          <rect x="-56" y="-104" width="112" height="208" rx="16" fill="var(--color-ink)" filter="url(#rough)" />
          <rect x="-44" y="-86" width="88" height="164" rx="6" fill="var(--color-ink-2)" />
          <rect x="-22" y="-34" width="14" height="52" fill="var(--color-mustard)" />
          <rect x="8" y="-34" width="14" height="52" fill="var(--color-mustard)" />
          <text x="0" y="52" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="var(--color-paper)">
            still worth it?
          </text>
          <circle cx="0" cy="90" r="5" fill="var(--color-ink-2)" />
        </g>
      </g>
      {/* the cairn */}
      <g className="sway" style={{ transformOrigin: '148px 430px' }}>
        <g filter="url(#rough)">
          {stones.map(([cx, cy, rx, ry], i) => (
            <ellipse
              key={cy}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill={i % 2 ? 'var(--color-paper)' : 'var(--color-ink)'}
              stroke="var(--color-ink)"
              strokeWidth="3"
            />
          ))}
        </g>
      </g>
      {/* ground */}
      <path d="M0 436 H400" stroke="var(--color-ink)" strokeWidth="3" />
      <text x="24" y="484" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="var(--color-ink)">
        FOCUS 25:00
      </text>
      <text x="376" y="484" textAnchor="end" fontFamily="Inter, sans-serif" fontSize="17" fontWeight="600" fill="var(--color-ink)">
        DAY SCORE 82
      </text>
    </Poster>
  )
}
