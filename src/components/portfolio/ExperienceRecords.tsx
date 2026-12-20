'use client'

import { useInView } from 'motion/react'
import { useRef } from 'react'
import { type EducationItem, education, experience } from '@/data/resume'
import { AnimatedNumber } from './AnimatedNumber'
import { JobRecord } from './JobRecord'
import { WorkList } from './WorkList'

/** A row on phones, a column from 768px. */
function Score({ item }: { item: EducationItem }) {
  const ref = useRef<HTMLLIElement>(null)
  const active = useInView(ref, { once: true, amount: 0.4 })
  return (
    <li ref={ref} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 min-[360px]:grid-cols-[7.5rem_minmax(0,1fr)] min-[360px]:gap-x-5 md:flex md:flex-col">
      <div className="flex flex-col-reverse justify-end md:block">
        <p className="mt-1.5 text-sm text-sand-touch md:mt-0 md:text-base">{item.measure}</p>
        <p className="font-display text-[2rem] leading-none min-[360px]:text-[2.5rem] font-light tracking-[-0.02em] md:mt-1 md:text-[clamp(3.5rem,7.5vw,7.5rem)] [&>span]:tabular-nums">
          <AnimatedNumber stat={item.score} active={active} />
        </p>
      </div>
      <span aria-hidden className="order-first col-span-2 mb-4 block h-px bg-line-strong md:order-none md:mt-6 md:mb-0">
        <span className={`block h-full origin-left bg-sand-touch transition-transform duration-1000 ease-standard motion-reduce:transition-none ${active ? '' : 'scale-x-0'}`} />
      </span>
      <div className="max-md:text-sm min-[360px]:max-md:text-[0.9375rem]">
        <h4 className="text-[0.9375rem] leading-snug md:mt-5 md:text-lg md:leading-7 lg:text-balance">{item.degree}</h4>
        <p className="mt-0.5 text-stone-gray md:mt-1">{item.institution}</p>
        <p className="text-stone-gray md:mt-1">{item.period}</p>
      </div>
    </li>
  )
}

/** The detail behind the timeline: each job, then every qualification. On phones each holds one screen. */
export function ExperienceRecords() {
  return (
    <div className="bg-deep-black">
      <WorkList />
      <div className="lg:hidden">
        {experience.map((job, i) => (
          <JobRecord key={job.id} job={job} title={i === 0 ? 'Work' : undefined} />
        ))}
      </div>

      <div className="gutter flex min-h-svh flex-col justify-center pt-16 pb-5 lg:block lg:min-h-0 lg:pt-0 lg:pb-40">
        <h3 className="font-display text-3xl font-light lg:text-5xl">Education</h3>
        <ul className="mt-6 grid gap-5 min-[360px]:mt-8 min-[360px]:gap-8 md:mt-12 md:grid-cols-3 lg:mt-16 lg:gap-14">
          {education.map((item) => (
            <Score key={item.degree} item={item} />
          ))}
        </ul>
      </div>
    </div>
  )
}
