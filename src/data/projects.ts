import type { Project } from '#/data/types';

export type {
  PlaygroundGroup,
  PlaygroundGroupLabel,
  Project,
  ProjectLinkKind,
  ProjectTier,
} from '#/data/types';
export { PLAYGROUND_GROUP_LABELS } from '#/data/types';

export const projects: Project[] = [
  {
    slug: 'spk-gis',
    title: 'SPK GIS',
    summary:
      'Thesis project: building-maintenance DSS that ranks alternatives with SAW on an interactive GIS map.',
    role: 'Thesis project. I built the Next.js + MapLibre frontend and the NestJS + Postgres backend.',
    opsNote:
      'The NestJS API scores every alternative on the server; the frontend only renders the map.',
    tags: [
      'Next.js',
      'NestJS',
      'Postgres',
      'Docker',
      'React',
      'MapLibre',
      'TypeScript',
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
      'Bangkit capstone: Android app for early coronary-heart-disease risk prediction, split into API, app, and ML models.',
    role: 'Bangkit capstone (Cloud Computing path). I owned the API service and its cloud infrastructure (bucket, VM, Cloud Run, budget, and maintenance), including a cost-driven move from Cloud SQL to a VM.',
    opsNote:
      'I moved the database from Cloud SQL to a Compute Engine VM to keep the same data at a fraction of the cost for our capstone budget.',
    tags: [
      'Cloud Services',
      'API',
      'Android',
      'Machine Learning',
      'Docker',
      'GCP',
      'Python',
      'TypeScript',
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
      'Social-media post analytics for small businesses, built as three services: Next.js frontend, Elysia + Bun API, and FastAPI ML service.',
    role: 'Team project. I focused on the backend API and cross-service design.',
    opsNote:
      'The API is stateless and holds no data: scores come from the FastAPI ML service, and state lives in Supabase.',
    tags: [
      'Bun',
      'Elysia',
      'FastAPI',
      'Supabase',
      'Next.js',
      'TypeScript',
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

  // Playground order: impact, live demo, technical depth, then recency.
  // Group answers how the project came about (Client work / Learning /
  // Coursework); status answers whether it is usable yet (shipped / wip).
  // New entries belong at the top of their group, not appended at the end.

  // Client work — built for real users
  {
    slug: 'satpol',
    title: 'Satpol PP',
    summary:
      'A public-profile and information portal for Satpol PP Kota Semarang with news, galleries, ' +
      'services, and public documents editable from an admin panel.',
    tags: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'Vite', 'Postgres', 'Docker', 'S3'],
    href: 'https://github.com/bal16/satpol',
    hrefKind: 'source',
    demoHref: 'https://satpol.vercel.app',
    tier: 'playground',
    group: 'Client work',
    status: 'shipped',
  },
  {
    slug: 'mysc',
    title: 'mysc',
    summary:
      'A score counter for badminton and other short games, built with React, Vite, and Tailwind CSS.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    href: 'https://github.com/bal16/mysc',
    hrefKind: 'source',
    demoHref: 'https://mysc.vercel.app',
    tier: 'playground',
    group: 'Client work',
    status: 'shipped',
  },

  // Learning — experiments and things learned by building
  {
    slug: 'cuecubes',
    title: 'CueCubes',
    summary:
      'A speedcubing trainer with interactive 3D playback across five puzzles: ' +
      'algorithm catalogs, notation reference, and a scramble timer.',
    role: 'Solo project built while learning agentic development: planning, implementation, and Cloudflare Workers deployment.',
    tags: [
      'TanStack Start',
      'React',
      'TypeScript',
      'Cloudflare Workers',
      'cubing.js',
      'WebGL',
      'Zustand',
      'Tailwind CSS',
      'Bun',
    ],
    href: 'https://github.com/bal16/cuecubes',
    hrefKind: 'source',
    demoHref: 'https://cube.blly.my.id',
    tier: 'playground',
    group: 'Learning',
    status: 'shipped',
  },
  {
    slug: 'memos',
    title: 'Memos',
    summary:
      'Self-hosted Memos with a local-first Markdown mirror on a CasaOS personal server ' +
      '(Docker), Neon Postgres/S3, and a Linux CLI for two-way sync and quick capture.',
    role: 'Self-hosting project. The deployment, local CLI, and two-way sync are mine; the Memos app itself is upstream.',
    tags: ['Memos', 'Docker', 'CasaOS', 'Neon', 'Postgres', 'S3', 'Bash', 'systemd'],
    href: 'https://github.com/bal16/memos',
    hrefKind: 'source',
    demoHref: 'https://memos.blly.my.id/memos/LoruvoBxU5wutP3rR7wrEp',
    tier: 'playground',
    group: 'Learning',
    status: 'shipped',
  },
  {
    slug: 'statibin',
    title: 'Statibin',
    summary:
      'A serverless pastebin where the link is the database: Markdown is compressed and ' +
      'encrypted in the browser, so no server ever stores the paste.',
    tags: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Web Crypto', 'Argon2id'],
    href: 'https://github.com/bal16/statibin',
    hrefKind: 'source',
    demoHref: 'https://statibin.vercel.app',
    tier: 'playground',
    group: 'Learning',
    status: 'shipped',
  },
  {
    slug: 'markcache',
    title: 'markcache',
    summary:
      'Learning Vue templating through Nuxt: a small content-driven site built with Nuxt Content and deployed on Vercel.',
    tags: ['Nuxt', 'Vue', 'markdown'],
    href: 'https://github.com/bal16/markcache',
    hrefKind: 'source',
    demoHref: 'https://markcache.vercel.app',
    tier: 'playground',
    group: 'Learning',
    status: 'shipped',
  },
  {
    slug: 'thumbwave',
    title: 'Thumbwave',
    summary:
      'Turns an Android phone into a wireless Linux gamepad: a Go host daemon exposes ' +
      'Xbox 360 and DualSense devices, streams game rumble back to the phone, and encrypts ' +
      'control and input traffic with Noise_IK and ChaCha20-Poly1305.',
    role: 'Work in progress, built through agentic development: roadmap task IDs, AGENTS.md conventions, and an AI agent doing the implementation. Host and Android v0.1.2 are published, but hardware sign-off is still pending.',
    tags: [
      'Go',
      'Kotlin',
      'Jetpack Compose',
      'Linux uinput',
      'Noise Protocol',
      'ChaCha20-Poly1305',
      'UDP',
      'mDNS',
    ],
    href: 'https://github.com/bal16/thumbwave',
    hrefKind: 'source',
    releaseUrl: 'https://github.com/bal16/thumbwave/releases/tag/host-v0.1.2',
    tier: 'playground',
    group: 'Learning',
    status: 'wip',
  },
  {
    slug: 'verdant',
    title: 'Verdant',
    summary:
      'An offline-first personal finance tracker for Android and iOS: wallets, budgets, and ' +
      'transactions in local SQLite, with IDR-integer ledger math and no account required.',
    role: 'An older hand-built project that was later refined with an AI agent. Work in progress: v0.1.0 is released while cloud sync stays on the v1.1 roadmap.',
    tags: [
      'Expo',
      'React Native',
      'TypeScript',
      'Expo Router',
      'SQLite',
      'Drizzle ORM',
      'Zustand',
      'NativeWind',
    ],
    href: 'https://github.com/bal16/verdant',
    hrefKind: 'source',
    releaseUrl: 'https://github.com/bal16/verdant/releases/tag/v0.1.0',
    tier: 'playground',
    group: 'Learning',
    status: 'wip',
  },
  {
    slug: 'rim',
    title: 'Rim',
    summary:
      'A pure-Kotlin Android edge-volume gesture and floating slider for Pixel devices, ' +
      'with 100% offline operation and no AccessibilityService or INTERNET permission.',
    role: 'Work in progress, built through agentic development: Pixel-first beta gathering device feedback before a 1.0 release. v0.1.2 APK is published.',
    tags: [
      'Kotlin',
      'Android',
      'Jetpack Compose',
      'Material You',
      'Overlay',
      'Foreground Service',
      'DataStore',
    ],
    href: 'https://github.com/bal16/rim',
    hrefKind: 'source',
    releaseUrl: 'https://github.com/bal16/rim/releases/tag/v0.1.2',
    tier: 'playground',
    group: 'Learning',
    status: 'wip',
  },
  {
    slug: 'ariadm',
    title: 'ariadm',
    summary: 'Learning Go and desktop apps with Wails, pairing a Go core with a web UI.',
    tags: ['Go', 'Wails', 'SQLite', 'SolidJS', 'Tailwind CSS'],
    href: 'https://github.com/bal16/ariadm',
    hrefKind: 'source',
    releaseUrl: 'https://github.com/bal16/ariadm/releases/tag/v0.2.1',
    tier: 'playground',
    group: 'Learning',
    status: 'shipped',
  },
  {
    slug: 'malash',
    title: 'malash',
    summary:
      'A tiny web extension that auto-scrolls any page, built with TypeScript and Vite.',
    tags: ['SolidJS', 'TypeScript', 'Web extension', 'Vite', 'Tailwind CSS'],
    href: 'https://github.com/bal16/malash',
    hrefKind: 'source',
    releaseUrl: 'https://github.com/bal16/malash/releases/tag/v1.1.1',
    tier: 'playground',
    group: 'Learning',
    status: 'shipped',
  },
  {
    slug: 'declic',
    title: 'declic',
    summary:
      'A photo-exhibition and gallery platform for photography communities, ' +
      'built with a TanStack Start frontend, NestJS API, an image-processing worker, and S3 storage.',
    tags: ['TanStack Start', 'NestJS', 'S3'],
    href: 'https://github.com/bal16/declic-web',
    hrefKind: 'source',
    tier: 'playground',
    group: 'Learning',
    status: 'wip',
  },

  // Coursework — university assignments
  {
    slug: 'wave-musicplayer',
    title: 'Wave MusicPlayer',
    summary:
      'A ground-up rebuild of my OOP course music player with a local library for your own files.',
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
    releaseUrl: 'https://github.com/bal16/Wave-MusicPlayer/releases/tag/v0.2.0',
    tier: 'playground',
    group: 'Coursework',
    status: 'shipped',
  },
  {
    slug: 'manganda',
    title: 'manganDa',
    summary:
      'A social app where students swap affordable meal recommendations. ' +
      'Built as a Laravel + React + Inertia monolith, with a separate CodeIgniter 4 API rebuild in progress.',
    role: 'Group course project. I built the React (Inertia) frontend and its Laravel integration.',
    tags: ['Laravel', 'React', 'Inertia', 'JavaScript', 'PHP', 'MySQL', 'Tailwind CSS'],
    href: 'https://github.com/bal16/manganDa',
    hrefKind: 'source',
    tier: 'playground',
    group: 'Coursework',
    status: 'wip',
  },
];
