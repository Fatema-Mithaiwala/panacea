import type { CSSProperties } from 'react'
import type { FounderColor } from '@/data/founders'

/** Makes a founder's color available below this element as var(--founder). */
export const founderColor = (color: FounderColor) =>
  ({ '--founder': `var(--color-${color})` }) as CSSProperties
