import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { site } from './data/content'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  return (
    <MotionConfig reducedMotion="user">
      <header className="absolute inset-x-0 top-0 px-6 py-6 md:px-12">
        <nav aria-label="Main" className="flex justify-end gap-6 text-lg font-medium">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <Hero />
        <About />
        <Work />
      </main>
      <footer id="contact" className="px-6 py-32 md:px-12">
        <h2 className="text-5xl font-bold md:text-8xl">Say hello</h2>
        <a
          href={`mailto:${site.email}`}
          className="mt-6 inline-block text-xl underline decoration-coral decoration-4 underline-offset-8 md:text-3xl"
        >
          {site.email}
        </a>
      </footer>
    </MotionConfig>
  )
}
