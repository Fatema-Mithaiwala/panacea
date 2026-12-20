import type { ReactNode } from 'react'
import { CopyEmail } from '@/components/portfolio/CopyEmail'
import { site } from '@/data/site'
import { ContactIcon, type ContactIconName } from './ContactIcon'
import { InquiryForm } from './InquiryForm'

const links: { name: ContactIconName; href: string; target?: string; rel?: string; download?: boolean }[] = [
  { name: 'Email', href: `mailto:${site.email}` },
  ...site.social.map(({ label, href }) => ({ name: label as ContactIconName, href, target: '_blank', rel: 'noreferrer' })),
  { name: 'Resume', href: site.resume.href, download: true },
]

const row = 'grid min-h-14 grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center border-b border-line-strong'
const action = 'text-sm text-ice-blue transition-colors duration-250 group-hover/row:text-bone'

/**
 * Ways to reach out on the left, the form on the right. The home page and /contact both use it.
 * Once a message is sent, the confirmation takes the whole width.
 */
export function ContactPanel({ children }: { children?: ReactNode }) {
  return (
    <div className="group/panel grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-8">
      <div className="group-has-data-sent/panel:hidden min-w-0 lg:col-span-4">
        {children}
        <p className="mt-1 text-[0.9375rem] text-stone-gray max-lg:text-center lg:mt-0 lg:max-w-sm lg:font-display lg:text-3xl lg:leading-snug lg:font-light lg:text-bone [@media(max-height:639px)]:max-lg:hidden">{site.contact.copy}</p>
      </div>
      <div className="relative min-w-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:group-has-data-sent/panel:col-span-12 lg:group-has-data-sent/panel:col-start-1">
        <InquiryForm />
      </div>
      <ul className="group-has-data-sent/panel:hidden hidden self-end border-t border-line-strong lg:col-span-4 lg:row-start-2 lg:block">
        <li className={row}>
          <span className="text-stone-gray">Email</span>
          <a href={`mailto:${site.email}`} className="py-2 text-[min(4.1vw,1rem)] hover:text-ice-blue">
            {site.email}
          </a>
          <CopyEmail email={site.email} />
        </li>
        {site.social.map((item) => (
          <li key={item.label}>
            <a href={item.href} target="_blank" rel="noreferrer" className={`group/row ${row}`}>
              <span className="text-stone-gray">{item.label}</span>
              <span className="transition-colors duration-250 group-hover/row:text-ice-blue">{item.about}</span>
              <span className={action}>Open</span>
            </a>
          </li>
        ))}
        <li>
          <a href={site.resume.href} download className={`group/row ${row}`}>
            <span className="text-stone-gray">Resume</span>
            <span className="transition-colors duration-250 group-hover/row:text-ice-blue">PDF</span>
            <span className={action}>Download</span>
          </a>
        </li>
      </ul>

      {/* Phones: one centred row of icons */}
      <ul className="group-has-data-sent/panel:hidden flex gap-3 min-[375px]:justify-center min-[375px]:gap-4 lg:hidden">
        {links.map(({ name, ...link }) => (
          <li key={name}>
            <a {...link} aria-label={name} className="flex size-11 items-center justify-center rounded-full border border-line-strong text-ice-blue transition-colors active:border-ice-blue">
              <ContactIcon name={name} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
