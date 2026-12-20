import { About } from '@/components/About'
import { Contact } from '@/components/contact/Contact'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Intro } from '@/components/intro/Intro'
import { ReplayIntro } from '@/components/intro/ReplayIntro'
import { Journey } from '@/components/journey/Journey'
import { ExperienceRecords } from '@/components/portfolio/ExperienceRecords'
import { SkillIndex } from '@/components/portfolio/SkillIndex'
import { Skills } from '@/components/skills/Skills'
import { Works } from '@/components/works/Works'

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <SkillIndex />
        <Works />
        <Journey />
        <ExperienceRecords />
        <Contact />
      </main>
      <Footer>
        <ReplayIntro />
      </Footer>
    </>
  )
}
