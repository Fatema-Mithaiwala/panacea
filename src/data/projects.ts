import type { LayerId } from './layers'

/*
  Projects from the resume. Keep every line traceable to it: no invented names,
  clients, numbers or results. Covers are illustrations, except where
  `coverIsReal` is set.
*/

export interface Project {
  slug: string
  title: string
  category: string
  role: string
  period: string
  /** Only for work done as an employee. */
  company?: string
  description: string
  highlights: string[]
  /** The same highlights in a few words, shown beside the cover on phones. */
  facts: string[]
  coverImage: string
  /** The cover is a picture of the real site, not an illustration. */
  coverIsReal?: boolean
  /** Spelled as in resume.ts, so the skills index can match them. */
  technologies: string[]
  /** The layer that sets its color in the gallery. */
  layer: LayerId
}

export const projects: Project[] = [
  {
    slug: 'crm-erp-platform',
    title: 'CRM / ERP Platform',
    category: 'Enterprise platform',
    role: 'Frontend Developer',
    period: 'Apr 2026 – Present',
    company: 'PixelPetals',
    description: 'Sales, purchasing, inventory and project management in one enterprise system.',
    highlights: [
      'Developed sales and purchasing modules for 5 document types, with printable PDF templates.',
      'Built inventory screens for stock adjustments, warehouse storage, order picking and global search.',
      'Built a full-stack project management module with tasks, expenses and cost tracking, backed by REST APIs and integration tests.',
      'Developed backend APIs for bulk CSV/Excel import and export with permission checks and error tracking.',
      'Contributed 180+ Git commits in a multi-developer team using feature branches.',
    ],
    facts: ['5 document types, with printable PDFs', 'Bulk CSV and Excel import and export', '180+ Git commits in a multi-developer team'],
    coverImage: '/projects/crm-erp.webp',
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Sequelize ORM'],
    layer: 'frontend',
  },
  {
    slug: 'artist-booking',
    title: 'Artist Booking and Talent Marketplace',
    category: 'Marketplace',
    role: 'Full-Stack Developer',
    period: 'Jul 2026 – Present',
    description: 'A booking platform that takes 4 user roles from first offer to escrow payment.',
    highlights: [
      'Built booking workflows for 4 user roles, covering offers, counter-offers, contracts and escrow payments.',
      'Implemented in-app, email and push notifications, multi-currency pricing and end-to-end API tests.',
    ],
    facts: ['Offers, counter-offers and contracts', 'In-app, email and push notifications', 'Multi-currency pricing'],
    coverImage: '/projects/artist-booking.webp',
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'AWS S3', 'Firebase'],
    layer: 'backend',
  },
  {
    slug: 'workforce-timesheet',
    title: 'Workforce and Timesheet Platform',
    category: 'HR and operations',
    role: 'Full-Stack Developer',
    period: 'May 2026 – Aug 2026',
    description: 'Timesheets, onboarding, approvals and invoicing, with a separate view for each role.',
    highlights: [
      'Built timesheets, onboarding, approvals and invoicing with separate views for employees, managers and HR.',
    ],
    facts: ['Employee view', 'Manager view', 'HR view'],
    coverImage: '/projects/workforce.webp',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express.js', 'PostgreSQL'],
    layer: 'data',
  },
  {
    slug: 'corporate-website',
    title: 'Corporate Website',
    category: 'Product website',
    role: 'Frontend Developer',
    period: 'Nov 2026 – Dec 2026',
    description: 'Figma designs turned into responsive product pages with a mega-menu.',
    highlights: ['Translated Figma designs into responsive product pages with a mega-menu navigation system.'],
    facts: ['Figma to responsive pages', 'Mega-menu navigation system'],
    coverImage: '/projects/corporate.webp',
    technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'React Hook Form'],
    layer: 'frontend',
  },
  {
    slug: 'creative-studio',
    title: 'Creative Studio Website',
    category: 'Interactive 3D website',
    role: 'Frontend Developer',
    period: '2026',
    description: 'An interactive site with 3D figures and scroll-driven animations.',
    highlights: ['Built an interactive site with 3D figures and scroll-driven animations.'],
    facts: ['3D figures', 'Scroll-driven animations'],
    coverImage: '/projects/creative-studio.webp',
    coverIsReal: true,
    technologies: ['Next.js', 'TypeScript', 'Three.js', 'React Three Fiber', 'GSAP'],
    layer: 'backend',
  },
  {
    slug: 'library-management',
    title: 'Library Management System',
    category: 'Internship project',
    role: 'Software Engineering Intern',
    period: 'Jan 2025 – Jul 2025',
    company: 'Bacancy Technology',
    description: 'Frontend and full-stack features, and the SQL databases behind them.',
    highlights: [
      'Developed frontend and full-stack features, including work on a Library Management System.',
      'Designed and maintained SQL databases and optimized queries.',
    ],
    facts: ['Library Management System features', 'SQL database design and upkeep', 'Query optimization'],
    coverImage: '/projects/library.webp',
    technologies: ['.NET', 'Angular', 'React.js', 'SQL'],
    layer: 'data',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
