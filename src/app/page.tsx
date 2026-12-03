import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Intro } from '@/components/intro/Intro'
import { ReplayIntro } from '@/components/intro/ReplayIntro'
import { Minds } from '@/components/minds/Minds'

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Minds />
      </main>
      <Footer>
        <ReplayIntro />
      </Footer>
    </>
  )
}
