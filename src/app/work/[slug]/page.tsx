import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ViewTransition } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getLayer } from '@/data/layers'
import { getProject, projects } from '@/data/projects'
import { accentColor } from '@/lib/accentColor'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  return project ? { title: `${project.title}, ${project.category}`, description: project.description } : {}
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <div style={accentColor(getLayer(project.layer).color)}>
      <Header />
      <main>
        <div className="gutter pt-32 lg:pt-44">
          <h1 className="font-display max-w-6xl text-(length:--text-display) leading-[1.08] font-light tracking-[0.02em] text-balance">{project.title}</h1>
          <p className="mt-5 text-lg text-stone-gray">
            {project.role}{project.company && ` at ${project.company}`}, {project.period}
          </p>
        </div>
        {/* The same cover the visitor clicked in the gallery, grown to full width */}
        <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
          <div className="relative mt-12 aspect-4/3 overflow-hidden lg:mt-16 lg:aspect-video">
            <Image src={project.coverImage} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </ViewTransition>
        {!project.coverIsReal && <p className="gutter mt-4 text-sm text-stone-gray">The cover is an illustration, not a screenshot of the product.</p>}
        <div className="gutter grid gap-12 py-16 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <p className="font-display text-2xl leading-snug font-light text-balance lg:text-4xl">{project.description}</p>
            <h2 className="mt-12 text-(--accent)">What I did</h2>
            <ul className="mt-4 max-w-2xl divide-y divide-line-subtle border-y border-line-subtle text-lg leading-relaxed">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="py-4">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-(--accent)">Built with</h2>
            <ul className="mt-4 space-y-2 text-lg">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link href={`/work/${next.slug}`} className="group gutter block border-t border-line-subtle py-12 -outline-offset-4 lg:py-20">
          <span className="text-stone-gray">Next project</span>
          <span className="mt-3 block font-display text-(length:--text-display) leading-[1.1] font-light tracking-[0.02em] text-balance transition-colors duration-350 group-hover:text-ice-blue">
            {next.title}
          </span>
        </Link>
      </main>
      <Footer />
    </div>
  )
}
