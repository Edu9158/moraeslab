export type Project = {
  slug: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'concept';
  tags: string[];
};

export const STATUS_LABELS: Record<Project['status'], string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  concept: 'Concept',
};

export const PROJECTS: Project[] = [
  {
    slug: 'pacman',
    title: 'Pac-Man',
    description:
      'A faithful recreation of the classic Pac-Man game developed entirely from scratch.',
    status: 'in-progress',
    tags: ['React', 'TypeScript'],
  },
  {
    slug: 'counter',
    title: 'Counter',
    description:
      'A calculator application originally designed to simplify and automate calculations commonly used during undergraduate physics studies.',
    status: 'in-progress',
    tags: ['React', 'TypeScript'],
  },
  {
    slug: 'fiscaly',
    title: 'Fiscaly',
    description:
      'A conceptual project focused on automating tax calculations, fiscal validation and regulatory analysis for businesses.',
    status: 'concept',
    tags: ['C#', 'ASP.NET'],
  },
];
