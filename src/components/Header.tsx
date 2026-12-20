'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ScrollProgress } from '@/components/portfolio/ScrollProgress'
import { site } from '@/data/site'

export function Header() {
  const menu = useRef<HTMLDialogElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // The section crossing the middle of the screen is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `/#${entry.target.id}`
          if (entry.isIntersecting) setCurrent(href)
          else setCurrent((value) => (value === href ? '' : value))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { href } of site.nav) {
      const section = href.startsWith('/#') && document.getElementById(href.slice(2))
      if (section) observer.observe(section)
    }

    const wide = matchMedia('(min-width: 1024px)')
    const closeWhenWide = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', closeWhenWide)

    return () => {
      window.removeEventListener('scroll', onScroll)
      wide.removeEventListener('change', closeWhenWide)
      observer.disconnect()
    }
  }, [])

  return (
    // No bar: once the page scrolls, a black fade keeps the links readable over whatever passes under them.
    <header
      data-site-header
      className={`gutter fixed inset-x-0 top-0 z-40 flex items-center justify-between transition-[padding] duration-350 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-[120%] before:bg-linear-to-b before:from-deep-black before:via-deep-black/85 before:via-60% before:to-transparent before:transition-opacity before:duration-350 ${scrolled ? 'py-2' : 'py-4 before:opacity-0 lg:py-6'}`}
    >
      <Link href="/" aria-label={`${site.fullName}, home`} className="flex min-h-11 items-center font-display text-lg font-medium tracking-[0.08em]">
        {site.monogram}
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-8 font-display text-xs font-medium tracking-[0.15em] uppercase lg:flex xl:gap-10">
        {site.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current === item.href ? 'location' : undefined}
            className="group relative flex min-h-11 items-center hover:text-ice-blue aria-[current]:text-ice-blue"
          >
            {item.label}
            <span aria-hidden className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-ice-blue transition-transform duration-350 ease-standard group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
          </Link>
        ))}
        <Link href={site.cta.href} className="flex min-h-11 items-center rounded-full border border-line-strong px-5 transition-colors hover:border-ice-blue hover:text-ice-blue">
          {site.cta.label}
        </Link>
      </nav>

      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
        className="-mr-2 min-h-11 px-2 font-display text-xs font-medium tracking-[0.15em] uppercase lg:hidden"
      >
        Menu
      </button>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="fixed inset-0 m-0 size-full max-h-none max-w-none -translate-y-full overflow-y-auto bg-deep-black text-bone transition-all duration-650 ease-smooth transition-discrete open:translate-y-0 motion-reduce:transition-none starting:open:-translate-y-full"
      >
        <div className="gutter flex min-h-full flex-col pt-4 pb-10">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-medium tracking-[0.08em]">{site.monogram}</span>
            <button
              type="button"
              onClick={() => menu.current?.close()}
              className="-mr-2 min-h-11 px-2 font-display text-xs font-medium tracking-[0.15em] uppercase"
            >
              Close
            </button>
          </div>
          <nav aria-label="Menu" className="my-auto py-8">
            <ul>
              {site.nav.map((item) => (
                <li key={item.href} className="border-b border-line-subtle">
                  <Link
                    href={item.href}
                    onClick={() => menu.current?.close()}
                    className="block py-3.5 font-display text-3xl font-light tracking-[0.06em] active:text-ice-blue"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href={site.cta.href} onClick={() => menu.current?.close()} className="button-primary self-start">
            {site.cta.label}
          </Link>
        </div>
      </dialog>
      {scrolled && <ScrollProgress />}
    </header>
  )
}
