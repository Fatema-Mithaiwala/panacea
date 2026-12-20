/*
  The three layers of the stack. They set the colors, the 3D figure and the
  steps of the skills section. Skills come from the resume.
*/

export type AccentColor = 'sand-touch' | 'ice-blue' | 'bone'
export type LayerId = 'frontend' | 'backend' | 'data'

export interface Layer {
  id: LayerId
  title: string
  /** One word, for the step buttons and the intro cards. */
  short: string
  /** A design token name. */
  color: AccentColor
  /** Six, placed around the figure on wide screens. */
  skills: string[]
  /** Project slugs from projects.ts that show this layer. */
  usedIn: string[]
}

export const layers: Layer[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    short: 'Frontend',
    color: 'sand-touch',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js and GSAP', 'Angular'],
    usedIn: ['corporate-website', 'creative-studio'],
  },
  {
    id: 'backend',
    title: 'Backend',
    short: 'Backend',
    color: 'ice-blue',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT and RBAC', 'Sequelize ORM', '.NET Core Web API'],
    usedIn: ['crm-erp-platform', 'artist-booking'],
  },
  {
    id: 'data',
    title: 'Databases and cloud',
    short: 'Data',
    color: 'bone',
    skills: ['PostgreSQL', 'SQL Server', 'MySQL', 'Firebase', 'AWS S3', 'Query optimization'],
    usedIn: ['workforce-timesheet', 'library-management'],
  },
]

export const getLayer = (id: LayerId) => layers.find((layer) => layer.id === id)!
