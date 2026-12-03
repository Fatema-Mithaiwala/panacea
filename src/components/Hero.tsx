import { motion } from 'motion/react'
import { site } from '../data/content'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  return (
    <section className="flex min-h-svh flex-col justify-end gap-8 px-6 pt-28 pb-10 md:px-12">
      <h1
        aria-label={site.name}
        className="flex overflow-hidden text-[22vw] leading-[0.95] font-extrabold tracking-tighter"
      >
        {[...site.name].map((letter, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block"
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: i * 0.06, ease }}
          >
            {letter}
          </motion.span>
        ))}
      </h1>
      <motion.p
        className="max-w-xl text-xl md:text-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease }}
      >
        {site.intro}
      </motion.p>
    </section>
  )
}
