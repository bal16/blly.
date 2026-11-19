export type ProjectTier = 'featured' | 'playground';
export type ProjectLinkKind = 'demo' | 'source';

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Backward-compatible alias for playground item description */
  description?: string;
  tags: string[];
  tier: ProjectTier;
  group?: 'Work in progress' | 'Learning' | 'Coursework';
  role?: string;
  /** The claim beyond the summary: the infra or cross-service decision behind it. */
  opsNote?: string;
  thumbnail?: string;
  thumbnailFit?: 'cover' | 'contain';
  href?: string;
  hrefKind?: ProjectLinkKind;
  demoHref?: string;
};

export const projects: Project[] = [
  // --- Featured Works (Selected Works) ---
  {
    slug: 'spk-gis',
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
    hrefKind: 'source',
    demoHref: 'https://spk-gis.vercel.app',
    tier: 'featured',
  },
  {
    slug: 'beatwell',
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
    hrefKind: 'source',
    tier: 'featured',
  },
  {
    slug: 'nocap-ai',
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
    hrefKind: 'source',
    tier: 'featured',
  },

  // --- Playground Items (Work in progress) ---
  {
    slug: 'declic',
    title: 'declic',
    summary:
      'A photo-exhibition and gallery platform for photography communities — ' +
      'TanStack Start frontend, NestJS API, an image-processing worker, and S3 storage.',
    tags: ['TanStack Start', 'NestJS', 'S3'],
    href: 'https://github.com/bal16/declic-web',
    hrefKind: 'source',
    tier: 'playground',
    group: 'Work in progress',
  },
  {
    slug: 'mysc',
    title: 'mysc',
    summary:
      'A fast, responsive score counter for badminton and other short games, built with React, Vite, and Tailwind CSS.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    href: 'https://github.com/bal16/mysc',
    hrefKind: 'source',
    demoHref: 'https://mysc.vercel.app',
    tier: 'playground',
    group: 'Work in progress',
  },
  {
    slug: 'satpol',
    title: 'Satpol PP',
    summary:
      'A public-profile and information portal for Satpol PP Kota Semarang — news, galleries, ' +
      'services, and public documents, all editable from an admin panel.',
    tags: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'Vite', 'Postgres', 'Docker', 'S3'],
    href: 'https://github.com/bal16/satpol',
    hrefKind: 'source',
    demoHref: 'https://satpol.vercel.app',
    tier: 'playground',
    group: 'Work in progress',
  },

  // --- Playground Items (Learning) ---
  {
    slug: 'markcache',
    title: 'markcache',
    summary:
      'Learning Vue templating through Nuxt — a small content-driven site built with Nuxt Content, deployed on Vercel.',
    tags: ['Nuxt', 'Vue', 'markdown'],
    href: 'https://github.com/bal16/markcache',
    hrefKind: 'source',
    demoHref: 'https://markcache.vercel.app',
    tier: 'playground',
    group: 'Learning',
  },
  {
    slug: 'ariadm',
    title: 'ariadm',
    summary:
      'Learning Go and desktop apps with Wails — a Go core wired to a web-technology UI.',
    tags: ['Go', 'Wails', 'SQLite', 'SolidJS', 'TailwindCSS'],
    href: 'https://github.com/bal16/ariadm',
    hrefKind: 'source',
    tier: 'playground',
    group: 'Learning',
  },
  {
    slug: 'malash',
    title: 'malash',
    summary:
      'A tiny web extension that auto-scrolls any page, built with TypeScript and Vite.',
    tags: ['SolidJS', 'TypeScript', 'Web extension', 'Vite', 'TailwindCSS'],
    href: 'https://github.com/bal16/malash',
    hrefKind: 'source',
    tier: 'playground',
    group: 'Learning',
  },
  {
    slug: 'statibin',
    title: 'Statibin',
    summary:
      'A serverless pastebin where the link is the database — Markdown is compressed and ' +
      'encrypted in the browser, so no server ever stores the paste.',
    tags: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Web Crypto', 'Argon2id'],
    href: 'https://github.com/bal16/statibin',
    hrefKind: 'source',
    demoHref: 'https://statibin.vercel.app',
    tier: 'playground',
    group: 'Learning',
  },
  {
    slug: 'memos',
    title: 'Memos',
    summary:
      'Self-hosted Memos with a local-first Markdown mirror — CasaOS personal server ' +
      '(Docker) + Neon Postgres/S3, plus a Linux CLI for two-way sync and quick capture.',
    role: 'Self-hosting project — deployment, local CLI, and two-way sync are mine; the Memos app itself is upstream.',
    tags: ['Memos', 'Docker', 'CasaOS', 'Neon', 'Postgres', 'S3', 'Bash', 'systemd'],
    href: 'https://github.com/bal16/memos',
    hrefKind: 'source',
    demoHref: 'https://memos.blly.my.id/memos/LoruvoBxU5wutP3rR7wrEp',
    tier: 'playground',
    group: 'Learning',
  },

  // --- Playground Items (Coursework) ---
  {
    slug: 'wave-musicplayer',
    title: 'Wave MusicPlayer',
    summary:
      'A ground-up rebuild of my OOP course music player — local library for your own files',
    tags: [
      'Python',
      'Tkinter',
      'CustomTkinter',
      'SQLite',
      'VLC',
      'Miniaudioplayer',
      'Pillow',
    ],
    href: 'https://github.com/bal16/Wave-MusicPlayer',
    hrefKind: 'source',
    tier: 'playground',
    group: 'Coursework',
  },
  {
    slug: 'manganda',
    title: 'manganDa',
    summary:
      'A social app where students swap affordable meal recommendations — ' +
      'Laravel + React + Inertia monolith, with a separate frontend/backend rebuild (CodeIgniter 4 API) in progress.',
    role: 'Group course project — my focus: the React (Inertia) frontend and its Laravel integration',
    tags: ['Laravel', 'React', 'Inertia', 'JavaScript', 'PHP', 'MySQL', 'TailwindCSS'],
    href: 'https://github.com/bal16/manganDa',
    hrefKind: 'source',
    tier: 'playground',
    group: 'Coursework',
  },
];

// Populate description alias for backward compatibility
for (const p of projects) {
  if (!p.description) {
    p.description = p.summary;
  }
}

export const featuredProjects = projects.filter((p) => p.tier === 'featured');
export const playgroundProjects = projects.filter((p) => p.tier === 'playground');

export type PlaygroundGroup = {
  label: string;
  items: Project[];
};

export const PLAYGROUND_GROUP_LABELS = [
  'Work in progress',
  'Learning',
  'Coursework',
] as const;

export const playgroundGroups: PlaygroundGroup[] = PLAYGROUND_GROUP_LABELS.map(
  (label) => ({
    label,
    items: playgroundProjects.filter((p) => p.group === label),
  }),
).filter((g) => g.items.length > 0);

export function findProjectBySlug(slug: string): Project | undefined {
  const normalized = slug.toLowerCase().trim();
  return projects.find(
    (p) => p.slug === normalized || p.title.toLowerCase() === normalized,
  );
}
