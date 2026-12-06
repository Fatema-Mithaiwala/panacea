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
      copy: 'Three crafts, now working as one team.',
    },
  },

  works: {
    title: 'Selected works',
    copy: 'Made apart, before we were PANACEA. Hung together, because they belong in one room.',
    finale: {
      title: 'This frame is empty.',
      copy: 'It is waiting for the first project the three of us make together. It could be yours.',
    },
  },

  journey: {
    title: 'How we collaborate',
    copy: 'Five steps, from the first conversation to launch.',
    steps: [
      { title: 'Discover', text: 'All three of us listen first, until the problem is clear.' },
      { title: 'Imagine', text: 'We each sketch a different answer, then compare.' },
      { title: 'Design', text: 'We choose one idea and give it an exact form.' },
      { title: 'Build', text: 'We make it piece by piece, and show you as we go.' },
      { title: 'Deliver', text: 'We test it, finish it and switch it on.' },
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
