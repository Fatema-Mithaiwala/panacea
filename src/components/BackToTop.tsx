'use client'

/** The line beside the label pulls upward on hover. */
export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' })
      }}
      className="group flex min-h-11 items-center gap-3 hover:text-ice-blue"
    >
      <span aria-hidden className="h-5 w-0.5 origin-bottom scale-y-50 bg-ice-blue transition-transform duration-350 ease-standard group-hover:scale-y-100" />
      Back to top
    </button>
  )
}
