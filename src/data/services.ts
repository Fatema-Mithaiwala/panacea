export interface Pillar {
  title: string
  /** One word, for the step buttons. */
  short: string
  /** Slug of the founder who leads it. */
  lead: string
  services: string[]
}

export const pillars: Pillar[] = [
  {
    title: 'Creative & Design',
    short: 'Creative',
    lead: 'sophia-ross',
    services: ['UI/UX design', 'Branding', 'Visual identity', 'Graphic design', 'Creative direction', 'Digital experiences'],
  },
  {
    title: 'Technology & Engineering',
    short: 'Technology',
    lead: 'alex-morgan',
    services: ['Web development', 'Mobile applications', 'Backend systems', 'API development', 'Data engineering', 'AI and automation'],
  },
  {
    title: 'Client Experience & Strategy',
    short: 'Client',
    lead: 'jordan-lee',
    services: ['Client relationships', 'Requirement discovery', 'Project coordination', 'Business strategy', 'Communication', 'Delivery management'],
  },
]
