import type { Metadata } from 'next'
import { ContactPanel } from '@/components/contact/ContactPanel'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Write to ${site.fullName}, ${site.role.toLowerCase()}. ${site.availability}.`,
}

/** The same form as at the end of the home page, with an address of its own to share. */
export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="gutter grid min-h-svh content-center pt-20 pb-6 lg:pt-36 lg:pb-24">
        <ContactPanel>
          <h1 className="font-display max-lg:text-center lg:mb-8 text-(length:--text-display) leading-[1.08] font-light tracking-[0.02em]">{site.contact.title}</h1>
        </ContactPanel>
      </main>
      <Footer />
    </>
  )
}
