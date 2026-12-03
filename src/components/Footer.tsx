import type { ReactNode } from 'react'
import { site } from '@/data/site'

const year = new Date().getFullYear()

export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="gutter flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line-subtle pt-8 pb-24 text-sm text-stone-gray">
      <p>
        © {year} {site.name}
      </p>
      {children}
    </footer>
  )
}
