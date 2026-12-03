import { About } from '@/components/About'
import { Contact } from '@/components/contact/Contact'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Intro } from '@/components/intro/Intro'
import { ReplayIntro } from '@/components/intro/ReplayIntro'
import { Journey } from '@/components/journey/Journey'
import { Minds } from '@/components/minds/Minds'
import { Services } from '@/components/services/Services'
import { Works } from '@/components/works/Works'

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Minds />
        <Services />
        <Works />
        <Journey />
        <About />
        <Contact />
      </main>
      <Footer>
        <ReplayIntro />
      </Footer>
    </>
  )
}
