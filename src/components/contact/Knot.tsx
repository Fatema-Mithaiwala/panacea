import { knotPath, threadColors } from '@/lib/threads'

/** The three layer threads, tied into one. Each path is 1 long, so a dash offset of 1 hides it. */
export function Knot({ className = '' }: { className?: string }) {
  return (
    <svg data-knot aria-hidden viewBox="0 0 600 420" fill="none" className={className}>
      {threadColors.map((color, k) => (
        <g key={color} strokeDasharray="1 1">
          <path d={knotPath(k)} pathLength={1} stroke="var(--color-black-basalt)" strokeWidth={9} />
          <path d={knotPath(k)} pathLength={1} stroke={color} strokeWidth={3} />
        </g>
      ))}
    </svg>
  )
}
