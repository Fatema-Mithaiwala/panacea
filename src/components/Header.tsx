import Link from 'next/link'
import { site } from '@/data/site'

export function Header() {
  return (
    <header data-site-header className="gutter absolute inset-x-0 top-0 z-40 flex items-center justify-between py-4 lg:py-6">
      <Link href="/" className="flex min-h-11 items-center font-display text-sm font-medium tracking-[0.2em]">
        {site.name}
      </Link>
      <nav aria-label="Main" className="flex items-center gap-6 font-display text-xs font-medium tracking-[0.15em] uppercase lg:gap-10">
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} className="flex min-h-11 items-center hover:text-ice-blue">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
