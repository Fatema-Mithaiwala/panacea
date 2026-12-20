// Site copy for Fatema Mithaiwala's portfolio. Facts come from the resume PDF in public/resume/.
export const site = {
  /** Stands in for the name in the header, so the name itself appears once, in the hero. */
  monogram: 'FM',
  fullName: 'Fatema Mithaiwala',
  role: 'Full-Stack Developer',
  location: 'Dahod, Gujarat, India',
  email: 'ezzeyfatema@gmail.com',
  resume: { href: '/resume/Fatema-Mithaiwala-Resume.pdf', label: 'Download resume' },
  description:
    'Fatema Mithaiwala is a full-stack and frontend developer who builds enterprise CRM/ERP systems and role-based web applications with React.js, Next.js, TypeScript, Node.js and PostgreSQL.',
  availability: 'Open to full-stack and frontend roles',

  /** Whether search engines may list the site. */
  indexable: true,

  nav: [
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
  ],
  cta: { label: 'Contact', href: '/#contact' },

  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fatema-mithaiwala-41a665269', about: 'Work history' },
    { label: 'GitHub', href: 'https://github.com/Fatema-Mithaiwala', about: 'Code' },
  ],

  intro: {
    wordmark: 'HELLO',
    enter: 'Click or tap to enter',
    /** One per light on the figure. Read on from the greeting; the name in the hero completes the last one. */
    lines: ['I build interfaces', 'and the systems behind them.', 'My name is'],
  },

  hero: {
    line: { lead: 'Full-stack developer.', action: 'I build', seen: 'what you see', joint: 'and', unseen: 'what you don’t.' },
    secondary: { label: 'See projects', href: '#projects' },
  },

  about: {
    title: 'About me',
    statement: 'Good software is teamwork.',
    /** What I am like to work with, in plain words. */
    traits: [
      { name: 'Team player', text: 'I work side by side with other developers every day.' },
      { name: 'Creative', text: 'I look for a fresh way to show ordinary things.' },
      { name: 'Imaginative', text: 'I picture how it should feel before I build it.' },
      { name: 'Careful', text: 'I test what I build and welcome a second pair of eyes.' },
      { name: 'Always learning', text: 'Diploma, degree, job: I keep adding to what I know.' },
    ],
    facts: [
      { label: 'Based in', value: 'Dahod, Gujarat' },
      { label: 'Working at', value: 'PixelPetals' },
      { label: 'Studied at', value: 'CHARUSAT' },
    ],
  },

  skills: {
    title: 'What I work with',
    copy: 'Scroll through the stack. One person, rebuilt for each layer of the stack.',
    finale: {
      title: 'All three, together',
      short: 'Full stack',
      copy: 'Version-controlled with Git, tested with Postman, Swagger and end-to-end tests, and code reviewed.',
    },
    index: 'The full list',
  },

  works: {
    title: 'Projects',
    copy: 'Business platforms, a marketplace and interactive websites.',
    finale: {
      title: 'The next one could be yours.',
      copy: 'I am open to full-stack and frontend roles.',
    },
  },

  journey: {
    title: 'How I got here',
    copy: 'From a diploma in Dahod to enterprise software.',
    steps: [
      { mark: '2019', title: 'Diploma', text: 'Computer Science Engineering at Government Polytechnic, Dahod.' },
      { mark: '2022', title: 'B.Tech', text: 'Computer Science and Engineering at CHARUSAT, Changa.' },
      { mark: '2025', title: 'Internship', text: 'Software Engineering Intern at Bacancy Technology, Ahmedabad.' },
      { mark: '2026', title: 'PixelPetals', text: 'Frontend Developer on an enterprise CRM/ERP platform, Dahod.' },
      { mark: 'Next', title: 'Your team?', text: 'Open to full-stack and frontend roles.' },
    ],
  },

  contact: {
    title: 'Let’s talk.',
    copy: 'Tell me about the role or the project.',
    topics: ['Full-stack role', 'Frontend role', 'Freelance project', 'Something else'],
    sent: {
      title: 'Message sent.',
      copy: 'Thank you for writing. I will reply to the email address you gave.',
    },
    /** Heads the form at the end of the home page. */
    closing: 'Hiring? Let’s talk.',
  },
}
