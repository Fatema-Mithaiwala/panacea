import Image from 'next/image'
import { site } from '@/data/site'

/** The front of the ID badge. */
export function Badge() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-obsidian shadow-2xl shadow-deep-black">
      {/* The slot the clip goes through */}
      <span aria-hidden className="absolute top-2.5 left-1/2 z-10 h-2 w-14 -translate-x-1/2 rounded-full bg-deep-black" />
      <div className="relative mt-8 aspect-square overflow-hidden bg-deep-black">
        <Image src="/stage/profile.webp" alt="" fill sizes="340px" className="object-cover" />
      </div>
      <div className="px-5 pt-5 pb-6">
        <p className="font-display text-2xl">{site.role}</p>
        <p className="mt-2 text-sm text-ice-blue">{site.availability}</p>
      </div>
    </div>
  )
}
