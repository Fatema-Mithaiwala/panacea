// Edit this file to change site-wide text. All contact details are placeholders.
export const site = {
  name: 'PANACEA',
  description:
    'PANACEA is a creative and technology collective. Three minds, three perspectives, one creative force.',
  brandStatement: 'Creativity · Collaboration · Innovation',
  email: 'hello@example.com',

  /** Set to true at launch, once the dummy content is replaced. Until then search engines are told to stay away. */
  indexable: false,

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Minds', href: '/#minds' },
    { label: 'Works', href: '/#works' },
    { label: 'Services', href: '/#services' },
    { label: 'Journey', href: '/#journey' },
    { label: 'About', href: '/#about' },
  ],
  cta: { label: 'Let’s create', href: '/#contact' },

  // Placeholders. Point these at the real profiles.
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],

  intro: {
    lines: ['Three minds.', 'Three perspectives.', 'One creative force.'],
  },

  hero: {
    statement: 'Different minds.\nOne extraordinary vision.',
    copy: 'We bring creative thinking, thoughtful design and powerful technology together to transform ideas into meaningful experiences.',
    primary: { label: 'Explore our world', href: '#services' },
    secondary: { label: 'Meet the minds', href: '#minds' },
  },

  minds: {
    title: 'Meet the three minds',
    copy: 'Each of us has our own craft and our own portfolio. Pick a card to see the work behind it.',
  },

  services: {
    title: 'What we do together',
    copy: 'Three fields, each led by one of us.',
    finale: {
      title: 'One creative force',
      short: 'Together',
      copy: 'Most projects need all three of us.',
    },
  },

  works: {
    title: 'Selected works',
    copy: 'Concept projects, made to show how we think and what we can build.',
    more: 'More concepts',
  },

  journey: {
    title: 'How we collaborate',
    copy: 'We start with three separate views of your project and finish with one.',
    steps: [
      { title: 'Discover', text: 'Understand the challenge and the requirements.' },
      { title: 'Imagine', text: 'Explore possibilities and choose a creative direction.' },
      { title: 'Design', text: 'Turn the concept into a thoughtful experience.' },
      { title: 'Build', text: 'Develop the technology and bring the vision to life.' },
      { title: 'Deliver', text: 'Test, refine and launch the final experience.' },
    ],
  },

  about: {
    title: 'About PANACEA',
    statement:
      'Different perspectives create better possibilities. PANACEA brings together creativity, engineering and human connection.',
    story:
      'We believe exceptional work happens when different minds collaborate towards one shared vision. So a designer, an engineer and a client lead decided to stop handing work to each other and start making it together.',
    philosophy:
      'All three of us are in the room from the first conversation. The person who designs it, the person who builds it and the person you call all know why every decision was made.',
    mission: 'To turn ideas into experiences that are beautiful, dependable and useful to the people they are made for.',
    vision: 'A studio where creativity and technology are never separate departments.',
    values: [
      { title: 'Curiosity', text: 'We ask one more question before we answer.' },
      { title: 'Craft', text: 'We finish the parts nobody will notice.' },
      { title: 'Candor', text: 'We tell you early when something will not work.' },
    ],
  },

  contact: {
    title: 'Have an idea?\nLet’s make it real.',
    copy: 'Tell us what you have in mind. A rough sentence is enough to start.',
    projectTypes: ['Website', 'Mobile app', 'Branding and design', 'Data or AI', 'Wedding or event', 'Something else'],
    budgets: ['Not sure yet', 'Under $2,000', '$2,000 to $10,000', '$10,000 to $25,000', 'Over $25,000'],
  },
}
