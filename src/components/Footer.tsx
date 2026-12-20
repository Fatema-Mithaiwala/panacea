import Link from 'next/link'
import type { ReactNode } from 'react'
import { site } from '@/data/site'
import { BackToTop } from './BackToTop'

const year = new Date().getFullYear()
const link = 'inline-block py-1.5 hover:text-ice-blue'

export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="gutter border-t border-line-subtle bg-deep-black pt-16 pb-24 lg:pt-24">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="font-display text-3xl font-light tracking-[0.04em] lg:text-5xl">{site.role}</p>
          <p className="mt-4 text-stone-gray">{site.location}</p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
          <ul>
            {[...site.nav, site.cta].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-4">
          <ul>
            <li>
              <a href={site.resume.href} download className={link}>
                {site.resume.label}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
            {site.social.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer" className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-stone-gray">
        <p>
          © {year} {site.fullName}
        </p>
        {children}
        <BackToTop />
      </div>
    </footer>
  )
}
