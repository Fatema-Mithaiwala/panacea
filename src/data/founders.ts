// Dummy founders. Replace the names, text and images here; every page reads from this file.

export type FounderColor = 'sand-touch' | 'ice-blue' | 'bone'

export interface Founder {
  id: string
  slug: string
  /** Printed on the ID card. */
  cardNumber: string
  name: string
  role: string
  /** One or two words, used where space is tight. */
  discipline: string
  /** A design token name: the founder's line, lighting and profile accent. */
  color: FounderColor
  shortBio: string
  introduction: string
  profileImage: string
  characterModel?: string
  expertise: string[]
  tools: string[]
  /** One line for the ID card. */
  experienceSummary: string
  experience: { period: string; title: string; detail: string }[]
  achievements: string[]
  socialLinks: {
    linkedin?: string
    instagram?: string
    website?: string
    email?: string
  }
  /** Project slugs from projects.ts. */
  projects: string[]
}

export const founders: Founder[] = [
  {
    id: 'founder-01',
    slug: 'sophia-ross',
    cardNumber: 'PNC-001',
    name: 'Sophia Ross',
    role: 'Creative Director, UI/UX Designer',
    discipline: 'Creative',
    color: 'sand-touch',
    shortBio: 'I find the feeling first, then design everything that leads to it.',
    introduction:
      'I shape how a brand looks, moves and speaks. My work starts on paper, with the one impression someone should leave with, and ends when every screen supports it.',
    profileImage: '/founders/sophia-ross.webp',
    expertise: ['UI/UX design', 'Brand identity', 'Art direction'],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'After Effects'],
    experienceSummary: '8 years in design',
    experience: [
      { period: '2023 to now', title: 'Creative Director, PANACEA', detail: 'Leads design and art direction.' },
      { period: '2019 to 2023', title: 'Senior Product Designer', detail: 'Placeholder role. Replace with a real one.' },
      { period: '2015 to 2019', title: 'Visual Designer', detail: 'Placeholder role. Replace with a real one.' },
    ],
    achievements: ['Add an award or milestone', 'Add a talk, feature or publication'],
    socialLinks: { email: 'sophia@example.com' },
    projects: ['aurora', 'atelier', 'evermoment', 'velora'],
  },
  {
    id: 'founder-02',
    slug: 'alex-morgan',
    cardNumber: 'PNC-002',
    name: 'Alex Morgan',
    role: 'Technology Director, Backend and Data Engineer',
    discipline: 'Technology',
    color: 'ice-blue',
    shortBio: 'I build the part you never see, so the part you do see never fails.',
    introduction:
      'I design the systems underneath: databases, APIs, pipelines and the AI that uses them. I like software that stays quiet, stays fast and is easy for the next person to change.',
    profileImage: '/founders/alex-morgan.webp',
    expertise: ['Backend systems', 'Data engineering', 'AI and automation'],
    tools: ['TypeScript', 'Python', 'PostgreSQL', 'AWS'],
    experienceSummary: '9 years in engineering',
    experience: [
      { period: '2023 to now', title: 'Technology Director, PANACEA', detail: 'Leads architecture and engineering.' },
      { period: '2018 to 2023', title: 'Senior Data Engineer', detail: 'Placeholder role. Replace with a real one.' },
      { period: '2014 to 2018', title: 'Backend Developer', detail: 'Placeholder role. Replace with a real one.' },
    ],
    achievements: ['Add a certification or milestone', 'Add an open source project or talk'],
    socialLinks: { email: 'alex@example.com' },
    projects: ['nexflow', 'dataform', 'orbit', 'aurora'],
  },
  {
    id: 'founder-03',
    slug: 'jordan-lee',
    cardNumber: 'PNC-003',
    name: 'Jordan Lee',
    role: 'Client Relations, Business and Operations',
    discipline: 'Client relations',
    color: 'bone',
    shortBio: 'I listen for what a client means, then make sure that is what gets built.',
    introduction:
      'I sit between the idea and the people making it. I turn first conversations into clear plans, keep everyone honest about time and budget, and stay until the work is delivered.',
    profileImage: '/founders/jordan-lee.webp',
    expertise: ['Client relationships', 'Business strategy', 'Delivery management'],
    tools: ['Notion', 'Linear', 'HubSpot', 'Miro'],
    experienceSummary: '7 years in client work',
    experience: [
      { period: '2023 to now', title: 'Client Relations, PANACEA', detail: 'Leads discovery, planning and delivery.' },
      { period: '2020 to 2023', title: 'Account Manager', detail: 'Placeholder role. Replace with a real one.' },
      { period: '2016 to 2020', title: 'Project Coordinator', detail: 'Placeholder role. Replace with a real one.' },
    ],
    achievements: ['Add a milestone or certification', 'Add a community or business achievement'],
    socialLinks: { email: 'jordan@example.com' },
    projects: ['monarch', 'evermoment', 'nexflow', 'orbit'],
  },
]

export const getFounder = (slug: string) => founders.find((f) => f.slug === slug)
