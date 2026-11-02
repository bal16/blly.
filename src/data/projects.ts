export type Project = {
  title: string;
  summary: string;
  role?: string;
  tags: string[];
  thumbnail: string;
  href?: string;
};

export const projects: Project[] = [
  {
    title: 'SPK GIS',
    summary:
      'Thesis project: building-maintenance DSS that ranks alternatives with SAW on an interactive GIS map.',
    role: 'Thesis project — I built the Next.js + MapLibre frontend and the NestJS + Postgres backend',
    tags: [
      'Next.js',
      'NestJS',
      'Postgres',
      'Docker',
      'React',
      'MapLibre',
      'Typescript',
      'Prisma',
    ],
    thumbnail: '/shots/spk-gis.webp',
    href: 'https://github.com/bal16/SPK-GIS',
  },
  {
    title: 'BeatWell',
    summary:
      'Bangkit capstone: Android app for early coronary-heart-disease risk prediction — split into API, app, and ML models.',
    role: 'Bangkit capstone (Cloud Computing path) — my focus: the API service and its cloud infrastructure (bucket, VM, Cloud Run, budget, maintenance), including a cost-driven move from Cloud SQL to a VM.',
    tags: [
      'Cloud Services',
      'API',
      'Android',
      'Machine Learning',
      'Docker',
      'GCP',
      'Python',
      'Typescript',
      'Kotlin',
    ],
    thumbnail: '/shots/beatwell.webp',
    href: 'https://github.com/alif40550/BeatWell',
  },
  {
    title: 'NoCap.AI',
    summary:
      'Social-media post analytics for small businesses — a three-service system: Next.js frontend, Elysia + Bun API, FastAPI ML service.',
    role: 'Team project — my focus: the backend API & cross-service design',
    tags: [
      'Bun',
      'Elysia',
      'FastAPI',
      'Supabase',
      'Next.js',
      'Typescript',
      'Python',
      'Docker',
      'Postgres',
      'S3',
    ],
    thumbnail: '/shots/nocap-ai.webp',
    href: 'https://github.com/alif40550/nocap.ai',
  },
];
