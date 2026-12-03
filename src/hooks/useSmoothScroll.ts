import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Lenis smooth scrolling for mouse and trackpad, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function useSmoothScroll() {
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const lenis = new Lenis({
        anchors: true,
        // The page does not scroll while the intro plays.
        virtualScroll: () => document.documentElement.dataset.intro !== 'play',
      })
      const tick = (time: number) => lenis.raf(time * 1000)

      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
      }
    })
  })
}
