import type { CSSProperties } from 'react'
import type { AccentColor } from '@/data/layers'

/** Makes a layer's color available below this element as var(--accent). */
export const accentColor = (color: AccentColor) =>
  ({ '--accent': `var(--color-${color})` }) as CSSProperties
