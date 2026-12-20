'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

/** One-click email copy with crisp visual confirmation. */
export function CopyEmail({ email, className = '' }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard blocked; fallback silently leaves mailto link usable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`relative min-h-11 min-w-11 text-right text-sm text-ice-blue transition-colors duration-250 hover:text-bone ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="inline-block"
          >
            Copied
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="inline-block"
          >
            Copy<span className="sr-only"> email address</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
