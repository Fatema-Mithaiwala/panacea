// Dummy projects. They are concepts, not client work, and the site must label them that way.

export interface Project {
  id: string
  slug: string
  title: string
  category: string
  description: string
  coverImage: string
  year: string
  technologies: string[]
  services: string[]
  /** Founder slugs. */
  contributors: string[]
}

export const projects: Project[] = [
  {
    id: 'project-01', slug: 'aurora', title: 'AURORA', category: 'Premium e-commerce website',
    description: 'A lighting store where every product page starts dark and the product lights the room.',
    coverImage: '/projects/aurora.webp', year: '2026',
    technologies: ['Next.js', 'Shopify', 'GSAP'], services: ['UI/UX design', 'Web development'],
    contributors: ['sophia-ross', 'alex-morgan'],
  },
  {
    id: 'project-02', slug: 'nexflow', title: 'NEXFLOW', category: 'Business management platform',
    description: 'Orders, stock and staff schedules in one calm workspace for small manufacturers.',
    coverImage: '/projects/nexflow.webp', year: '2026',
    technologies: ['React', 'Node.js', 'PostgreSQL'], services: ['Backend systems', 'Requirement discovery'],
    contributors: ['alex-morgan', 'jordan-lee'],
  },
  {
    id: 'project-03', slug: 'velora', title: 'VELORA', category: 'Mobile application',
    description: 'A cycling companion that shows one thing at a time, so eyes stay on the road.',
    coverImage: '/projects/velora.webp', year: '2025',
    technologies: ['React Native', 'TypeScript'], services: ['UI/UX design', 'Mobile applications'],
    contributors: ['sophia-ross', 'alex-morgan'],
  },
  {
    id: 'project-04', slug: 'atelier', title: 'ATELIER', category: 'Brand identity and design',
    description: 'An identity for a ceramics studio, drawn from the marks fingers leave in clay.',
    coverImage: '/projects/atelier.webp', year: '2025',
    technologies: ['Illustrator', 'Figma'], services: ['Branding', 'Visual identity'],
    contributors: ['sophia-ross'],
  },
  {
    id: 'project-05', slug: 'evermoment', title: 'EVERMOMENT', category: 'Wedding digital experience',
    description: 'An invitation, guest list and photo album that grow into one keepsake.',
    coverImage: '/projects/evermoment.webp', year: '2025',
    technologies: ['Next.js', 'Motion'], services: ['Digital experiences', 'Project coordination'],
    contributors: ['sophia-ross', 'jordan-lee'],
  },
  {
    id: 'project-06', slug: 'dataform', title: 'DATAFORM', category: 'Analytics dashboard',
    description: 'A dashboard that opens with the one number that changed, and why.',
    coverImage: '/projects/dataform.webp', year: '2025',
    technologies: ['Python', 'dbt', 'React'], services: ['Data engineering', 'Web development'],
    contributors: ['alex-morgan'],
  },
  {
    id: 'project-07', slug: 'orbit', title: 'ORBIT', category: 'AI-powered business platform',
    description: 'An assistant that drafts routine replies and asks a person before sending any of them.',
    coverImage: '/projects/orbit.webp', year: '2026',
    technologies: ['TypeScript', 'Python', 'PostgreSQL'], services: ['AI and automation', 'Business strategy'],
    contributors: ['alex-morgan', 'jordan-lee'],
  },
  {
    id: 'project-08', slug: 'monarch', title: 'MONARCH', category: 'Corporate website',
    description: 'A property group told through its buildings, with the paperwork kept one click away.',
    coverImage: '/projects/monarch.webp', year: '2024',
    technologies: ['Next.js', 'Sanity'], services: ['Web development', 'Communication'],
    contributors: ['jordan-lee', 'sophia-ross'],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
