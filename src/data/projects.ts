/*
  Each founder's own work, from before PANACEA. The order is mixed on purpose, so
  the gallery reads as one collection. Keep makers alternating when you edit it.

  These are placeholders. Replace them with real projects and remove `concept`.
*/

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
  /** Founder slugs. One for individual work, several once projects are made together. */
  contributors: string[]
  /** Shows "Concept project", so a placeholder is never mistaken for client work. */
  concept?: boolean
}

export const projects: Project[] = [
  {
    id: 'project-01', slug: 'aurora', title: 'AURORA', category: 'Premium e-commerce website',
    description: 'A lighting store where every product page starts dark and the product lights the room.',
    coverImage: '/projects/aurora.webp', year: '2026',
    technologies: ['Figma', 'After Effects'], services: ['UI/UX design', 'Art direction'],
    contributors: ['sophia-ross'], concept: true,
  },
  {
    id: 'project-02', slug: 'nexflow', title: 'NEXFLOW', category: 'Business management platform',
    description: 'Orders, stock and staff schedules in one calm workspace for small manufacturers.',
    coverImage: '/projects/nexflow.webp', year: '2026',
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL'], services: ['Backend systems', 'API development'],
    contributors: ['alex-morgan'], concept: true,
  },
  {
    id: 'project-03', slug: 'monarch', title: 'MONARCH', category: 'Corporate website',
    description: 'A property group told through its buildings, with the paperwork kept one click away.',
    coverImage: '/projects/monarch.webp', year: '2024',
    technologies: ['Notion', 'Miro'], services: ['Requirement discovery', 'Delivery management'],
    contributors: ['jordan-lee'], concept: true,
  },
  {
    id: 'project-04', slug: 'atelier', title: 'ATELIER', category: 'Brand identity and design',
    description: 'An identity for a ceramics studio, drawn from the marks fingers leave in clay.',
    coverImage: '/projects/atelier.webp', year: '2025',
    technologies: ['Illustrator', 'Figma'], services: ['Branding', 'Visual identity'],
    contributors: ['sophia-ross'], concept: true,
  },
  {
    id: 'project-05', slug: 'orbit', title: 'ORBIT', category: 'AI-powered business platform',
    description: 'An assistant that drafts routine replies and asks a person before sending any of them.',
    coverImage: '/projects/orbit.webp', year: '2026',
    technologies: ['Python', 'TypeScript', 'PostgreSQL'], services: ['AI and automation', 'Backend systems'],
    contributors: ['alex-morgan'], concept: true,
  },
  {
    id: 'project-06', slug: 'evermoment', title: 'EVERMOMENT', category: 'Wedding digital experience',
    description: 'An invitation, guest list and photo album that grow into one keepsake.',
    coverImage: '/projects/evermoment.webp', year: '2025',
    technologies: ['Notion', 'Linear'], services: ['Client relationships', 'Project coordination'],
    contributors: ['jordan-lee'], concept: true,
  },
  {
    id: 'project-07', slug: 'velora', title: 'VELORA', category: 'Mobile application',
    description: 'A cycling companion that shows one thing at a time, so eyes stay on the road.',
    coverImage: '/projects/velora.webp', year: '2025',
    technologies: ['Figma', 'Principle'], services: ['UI/UX design', 'Digital experiences'],
    contributors: ['sophia-ross'], concept: true,
  },
  {
    id: 'project-08', slug: 'dataform', title: 'DATAFORM', category: 'Analytics dashboard',
    description: 'A dashboard that opens with the one number that changed, and why.',
    coverImage: '/projects/dataform.webp', year: '2025',
    technologies: ['Python', 'dbt', 'React'], services: ['Data engineering', 'Web development'],
    contributors: ['alex-morgan'], concept: true,
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
