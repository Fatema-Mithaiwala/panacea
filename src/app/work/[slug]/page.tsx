import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ViewTransition } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getFounder } from '@/data/founders'
import { getProject, projects } from '@/data/projects'
import { founderColor } from '@/lib/founderColor'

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
    <>
      <Header />
      <main>
        <div className="gutter pt-32 lg:pt-44">
          <h1 className="font-display text-(length:--text-hero) leading-none font-light tracking-[0.1em]">{project.title}</h1>
          <p className="mt-5 text-lg text-stone-gray">
            {project.category}, {project.year}.{project.concept && ' Concept project.'}
          </p>
        </div>
        {/* The same cover the visitor clicked in the gallery, grown to full width */}
        <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
          <div className="relative mt-12 aspect-4/3 overflow-hidden lg:mt-16 lg:aspect-video">
            <Image src={project.coverImage} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </ViewTransition>
        <div className="gutter grid gap-12 py-16 lg:grid-cols-12 lg:py-28">
          <p className="font-display text-2xl leading-snug font-light text-balance lg:col-span-7 lg:text-4xl">{project.description}</p>
          <dl className="grid content-start gap-7 lg:col-span-4 lg:col-start-9">
            <div>
              <dt className="text-stone-gray">Services</dt>
              <dd className="mt-1.5">{project.services.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-stone-gray">Technology</dt>
              <dd className="mt-1.5">{project.technologies.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-stone-gray">Made by</dt>
              {project.contributors.map((slug) => {
                const founder = getFounder(slug)
                return (
                  founder && (
                    <dd key={slug} style={founderColor(founder.color)} className="mt-1.5">
                      <Link href={`/people/${slug}`} className="inline-block py-1 text-(--founder) underline underline-offset-4">
                        {founder.name}
                      </Link>
                      <span className="text-stone-gray">, {founder.discipline.toLowerCase()}</span>
                    </dd>
                  )
                )
              })}
            </div>
          </dl>
        </div>
        <Link href={`/work/${next.slug}`} className="group gutter block border-t border-line-subtle py-12 -outline-offset-4 lg:py-20">
          <span className="text-stone-gray">Next project</span>
          <span className="mt-3 block font-display text-(length:--text-display) leading-none font-light tracking-[0.08em] transition-colors duration-350 group-hover:text-ice-blue">
            {next.title}
          </span>
        </Link>
      </main>
      <Footer />
    </>
  )
}
