import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { founders, getFounder } from '@/data/founders'
import { founderColor } from '@/lib/founderColor'

// Foundation version: identity and expertise only. The full portfolio is step 4 in storyboard.md.

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => founders.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const founder = getFounder((await params).slug)
  return founder ? { title: `${founder.name}, ${founder.role}`, description: founder.shortBio } : {}
}

export default async function Profile({ params }: Props) {
  const founder = getFounder((await params).slug)
  if (!founder) notFound()

  return (
    <div style={founderColor(founder.color)}>
      <Header />
      <main className="gutter grid min-h-svh items-center gap-10 pt-28 pb-20 lg:grid-cols-12">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-deep-black lg:col-span-5">
          <Image src={founder.profileImage} alt="" fill priority sizes="(max-width: 1024px) 88vw, 40vw" className="object-cover" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="font-mono text-sm text-(--founder)">{founder.cardNumber}</p>
          <h1 className="mt-4 font-display text-(length:--text-display) leading-[1.1] font-light tracking-[0.04em]">{founder.name}</h1>
          <p className="mt-3 text-lg text-stone-gray">{founder.role}</p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed">{founder.introduction}</p>
          <dl className="mt-8 grid gap-6 border-t border-line-subtle pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-stone-gray">Expertise</dt>
              <dd className="mt-2 leading-relaxed">{founder.expertise.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-stone-gray">Tools</dt>
              <dd className="mt-2 leading-relaxed">{founder.tools.join(', ')}</dd>
            </div>
          </dl>
          <Link href="/#minds" className="button-secondary mt-10">
            All three minds
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
