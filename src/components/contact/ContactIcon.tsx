const paths = {
  Email: 'M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5',
  LinkedIn: 'M4 4h16v16H4zM8 11v5.5M8 7.6v.1M11.8 16.5V11M11.8 13.4c0-3.2 4.4-3.2 4.4 0v3.1',
  GitHub:
    'M9.3 20.5v-3.2c-3.6.9-4.4-1.6-5.8-2M14.7 20.5v-3.4c0-.9-.2-1.5-.7-2 2.6-.3 5-1.2 5-5.1 0-1.2-.4-2.2-1.2-3 .2-.7.2-1.6-.2-2.6 0 0-1-.3-3.2 1.2a11 11 0 0 0-5.8 0C6.4 4.1 5.4 4.4 5.4 4.400c-.4 1-.4 1.9-.2 2.600C4.400 7.8 4 8.8 4 10c0 3.9 2.4 4.8 5 5.1-.4.4-.7 1.1-.7 2',
  Resume: 'M12 4v11M7.500 10.8 12 15.300l4.500-4.500M5 19.500h14',
}

export type ContactIconName = keyof typeof paths

/** Line icons for the contact links, one stroke weight. */
export function ContactIcon({ name }: { name: ContactIconName }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d={paths[name]} />
    </svg>
  )
}
