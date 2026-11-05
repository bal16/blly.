export type Project = {
  title: string;
  summary: string;
  role?: string;
  /** The claim beyond the summary: the infra or cross-service decision behind it. */
  opsNote?: string;
  tags: string[];
  thumbnail: string;
  thumbnailFit?: 'cover' | 'contain';
  href?: string;
};

export const projects: Project[] = [
  {
    title: 'SPK GIS',
    summary:
      'Thesis project: building-maintenance DSS that ranks alternatives with SAW on an interactive GIS map.',
    role: 'Thesis project — I built the Next.js + MapLibre frontend and the NestJS + Postgres backend',
    opsNote:
      'Every verdict on the map is computed server-side: the NestJS API scores the alternatives, the frontend only renders them.',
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
    opsNote:
      'Cost call: the database moved from Cloud SQL to a Compute Engine VM — same data at a fraction of the cost, sized to a capstone budget.',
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
    thumbnailFit: 'contain',
    href: 'https://github.com/alif40550/BeatWell',
  },
  {
    title: 'NoCap.AI',
    summary:
      'Social-media post analytics for small businesses — a three-service system: Next.js frontend, Elysia + Bun API, FastAPI ML service.',
    role: 'Team project — my focus: the backend API & cross-service design',
    opsNote:
      'Stateless by design: the API holds no data — scores come from the FastAPI ML service, state lives in Supabase.',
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
