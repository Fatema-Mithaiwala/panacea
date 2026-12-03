interface Props {
  id: string
  title: string
  copy?: string
}

/** The opening of a section: title on the left, one sentence on the right. */
export function SectionHeading({ id, title, copy }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <h2 id={id} className="font-display text-(length:--text-display) leading-[1.1] font-light tracking-[0.04em] text-balance lg:col-span-7">
        {title}
      </h2>
      {copy && (
        <p className="max-w-md text-lg leading-relaxed text-stone-gray lg:col-span-4 lg:col-start-9 lg:self-end">{copy}</p>
      )}
    </div>
  )
}
