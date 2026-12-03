// Edit this file to change site-wide text. All contact details are placeholders.
export const site = {
  name: 'PANACEA',
  description:
    'PANACEA is a creative and technology collective. Three minds, three perspectives, one creative force.',
  brandStatement: 'Creativity · Collaboration · Innovation',
  email: 'hello@example.com',

  /** Set to true at launch, once the dummy content is replaced. Until then search engines are told to stay away. */
  indexable: false,

  // Add each section here as it is built.
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Minds', href: '/#minds' },
  ],

  intro: {
    lines: ['Three minds.', 'Three perspectives.', 'One creative force.'],
  },

  hero: {
    statement: 'Different minds.\nOne extraordinary vision.',
    copy: 'We bring creative thinking, thoughtful design and powerful technology together to transform ideas into meaningful experiences.',
    // "Explore" should point to the capabilities section once it exists.
    primary: { label: 'Explore our world', href: '#minds' },
    secondary: { label: 'Meet the minds', href: '#minds' },
  },

  minds: {
    title: 'Meet the three minds',
    copy: 'Each of us has our own craft and our own portfolio. Pick a card to see the work behind it.',
  },
}
