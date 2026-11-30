import type { Skills } from '#/data/types';

export type { SkillGroup, Skills } from '#/data/types';

export const skills: Skills = {
  intro: "The tools I use most, and what I'm learning next.",
  groups: [
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'PHP'] },
    {
      label: 'Cloud & infrastructure',
      items: ['Vercel', 'S3', 'Google Cloud Platform', 'Supabase'],
    },
    { label: 'DevOps tooling', items: ['Git & GitHub', 'Bun'] },
    {
      label: 'Frameworks & libraries',
      items: [
        'React',
        'TanStack Start',
        'Next.js',
        'NestJS',
        'Elysia',
        'Prisma',
        'Drizzle',
        'Vue',
        'Nuxt',
        'Laravel',
        'Tailwind CSS',
      ],
    },
  ],
  currently: [
    'Docker',
    'Terraform',
    'GitHub Actions',
    'Go',
    'React Native',
    'SolidJS',
    'Agentic development',
  ],
};
