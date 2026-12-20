// Structured resume data sourced directly from Fatema Mithaiwala - Resume (final).pdf

import type { AccentColor } from './layers'

export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  period: string
  context?: string
  stack: string[]
  highlights: { title: string; text: string }[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  score: CountedNumber
  /** What the score is measured in. */
  measure: string
}

export interface SkillCategory {
  id: string
  label: string
  color: AccentColor
  skills: string[]
}

export interface CountedNumber {
  value: number
  suffix: string
  decimals?: number
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    color: 'sand-touch',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3', 'C#'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    color: 'sand-touch',
    skills: ['React.js', 'Next.js', 'Angular', 'Tailwind CSS', 'Responsive Design', 'Radix UI', 'Recharts', 'Three.js', 'GSAP'],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: 'ice-blue',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Sequelize ORM', '.NET Core Web API', 'Entity Framework Core', 'JWT', 'RBAC'],
  },
  {
    id: 'databases',
    label: 'Databases and cloud',
    color: 'bone',
    skills: ['PostgreSQL', 'SQL Server', 'MySQL', 'AWS S3', 'Firebase'],
  },
  {
    id: 'tools',
    label: 'Tools and practices',
    color: 'bone',
    skills: ['Git', 'GitHub', 'Code Review', 'Postman', 'Swagger', 'API Testing', 'End-to-End Testing', 'Agile'],
  },
]

export const experience: ExperienceItem[] = [
  {
    id: 'pixelpetals',
    role: 'Frontend Developer',
    company: 'PixelPetals',
    location: 'Dahod',
    period: 'Apr 2026 – Present',
    context: 'Enterprise CRM/ERP Platform',
    stack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Sequelize ORM'],
    highlights: [
      { title: 'Sales and purchasing', text: '5 document types, with printable PDF templates.' },
      { title: 'Inventory', text: 'Stock adjustments, warehouse storage, order picking and global search.' },
      { title: 'Project management', text: 'Tasks, expenses and cost tracking, backed by REST APIs and integration tests.' },
      { title: 'Bulk import and export', text: 'CSV and Excel APIs with permission checks and error tracking.' },
      { title: 'Teamwork', text: '180+ Git commits in a multi-developer team using feature branches.' },
    ],
  },
  {
    id: 'bacancy',
    role: 'Software Engineering Intern',
    company: 'Bacancy Technology',
    location: 'Ahmedabad',
    period: 'Jan 2025 – Jul 2025',
    stack: ['.NET', 'Angular', 'React', 'SQL'],
    highlights: [
      { title: 'Library Management System', text: 'Frontend and full-stack features.' },
      { title: 'SQL databases', text: 'Design, maintenance and query optimization.' },
    ],
  },
]

export const education: EducationItem[] = [
  {
    degree: 'B.Tech, Computer Science and Engineering',
    institution: 'CHARUSAT, Changa',
    period: '2022 – 2025',
    score: { value: 9.1, suffix: '/10', decimals: 1 },
    measure: 'CGPA',
  },
  {
    degree: 'Diploma, Computer Science Engineering',
    institution: 'Government Polytechnic, Dahod',
    period: '2019 – 2022',
    score: { value: 9.3, suffix: '/10', decimals: 1 },
    measure: 'CGPA',
  },
  {
    degree: 'Senior Secondary',
    institution: 'St. Mary’s School, Dahod',
    period: '2018 – 2019',
    score: { value: 84.6, suffix: '%', decimals: 1 },
    measure: 'Marks',
  },
]
