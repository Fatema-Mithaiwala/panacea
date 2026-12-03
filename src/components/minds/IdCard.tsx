'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useId, useState } from 'react'
import type { Founder } from '@/data/founders'

/** The badge itself. Details show on hover, on keyboard focus, and on tap. */
export function IdCard({ founder, onActive }: { founder: Founder; onActive: (active: boolean) => void }) {
  const [open, setOpen] = useState(false)
  const details = useId()

  return (
    <article
      data-open={open || undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onActive(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onActive(false)}
      onFocus={() => onActive(true)}
      onBlur={() => onActive(false)}
      className="group relative overflow-hidden rounded-2xl border border-line-strong bg-obsidian shadow-2xl shadow-deep-black"
    >
      {/* The slot the clip goes through */}
      <span aria-hidden className="absolute top-2.5 left-1/2 z-10 h-2 w-14 -translate-x-1/2 rounded-full bg-deep-black" />

      <div className="flex justify-between px-5 pt-8 pb-3 text-xs">
        <span className="font-display font-medium tracking-[0.2em]">PANACEA</span>
        <span className="font-mono text-stone-gray">{founder.cardNumber}</span>
      </div>

      <div className="relative aspect-square overflow-hidden bg-deep-black">
        <Image
          src={founder.profileImage}
          alt=""
          fill
          sizes="(max-width: 1024px) 340px, 26vw"
          className="object-cover transition duration-650 ease-standard group-focus-within:opacity-25 group-data-open:opacity-25 motion-safe:group-hover:scale-105 [@media(hover:hover)]:group-hover:opacity-25"
        />
        <dl
          id={details}
          className="invisible absolute inset-0 flex translate-y-4 flex-col justify-end gap-4 p-5 text-sm opacity-0 transition-all duration-350 ease-standard group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-data-open:visible group-data-open:translate-y-0 group-data-open:opacity-100 motion-reduce:translate-y-0 [@media(hover:hover)]:group-hover:visible [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
        >
          <div>
            <dt className="text-stone-gray">Expertise</dt>
            <dd className="mt-1">{founder.expertise.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-stone-gray">Tools</dt>
            <dd className="mt-1">{founder.tools.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-stone-gray">Experience</dt>
            <dd className="mt-1">{founder.experienceSummary}</dd>
          </div>
        </dl>
      </div>

      {/* The founder's line, drawn across the card when it is active */}
      <span aria-hidden className="block h-0.5 bg-line-subtle">
        <span className="block h-full origin-left scale-x-12 bg-(--founder) transition-transform duration-650 ease-standard group-focus-within:scale-x-100 group-hover:scale-x-100 group-data-open:scale-x-100" />
      </span>

      <div className="px-5 pt-5 pb-5">
        <h3 className="font-display text-2xl tracking-[0.04em] transition-colors duration-350 group-focus-within:text-(--founder) group-hover:text-(--founder) group-data-open:text-(--founder)">
          {founder.name}
        </h3>
        <p className="mt-1 min-h-10 text-sm text-stone-gray">{founder.role}</p>
        <p className="mt-4 min-h-12 text-[0.9375rem] leading-relaxed">{founder.shortBio}</p>

        <div className="mt-4 flex items-center justify-between gap-4 text-sm font-medium">
          {/* With a mouse the whole card is the link. On touch, a tap on the card shows the details. */}
          <Link
            href={`/people/${founder.slug}`}
            className="relative z-20 py-3 text-(--founder) underline decoration-1 underline-offset-4 [@media(hover:hover)]:static [@media(hover:hover)]:after:absolute [@media(hover:hover)]:after:inset-0 [@media(hover:hover)]:after:z-20"
          >
            Open portfolio<span className="sr-only"> of {founder.name}</span>
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={details}
            onClick={() => setOpen(!open)}
            className="py-3 text-stone-gray after:absolute after:inset-0 after:z-10 [@media(hover:hover)]:hidden"
          >
            {open ? 'Hide details' : 'Show details'}
          </button>
        </div>
      </div>
    </article>
  )
}
