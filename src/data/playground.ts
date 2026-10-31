export type PlaygroundItem = {
  title: string;
  description: string;
  role?: string;
  tags: string[];
  href?: string;
};

export type PlaygroundGroup = {
  label: string;
  items: PlaygroundItem[];
};

export type Playground = {
  intro: string;
  groups: PlaygroundGroup[];
  terminalPreview: string[];
  terminalHref?: string;
  pageHref?: string;
};

export const playground: Playground = {
  intro:
    "Coursework rebuilds, tech I'm learning, and small tools I run for fun. Try the terminal.",
  groups: [
    {
      label: 'Work in progress',
      items: [
        {
          title: 'declic',
          description:
            'A photo-exhibition and gallery platform for photography communities — ' +
            'TanStack Start frontend, NestJS API, an image-processing worker, and S3 storage.',
          tags: ['TanStack Start', 'NestJS', 'S3'],
          href: 'https://github.com/bal16/declic-web',
        },
      ],
    },
    {
      label: 'Learning',
      items: [
        {
          title: 'markcache',
          description:
            'Learning Vue templating through Nuxt — a small content-driven site built with Nuxt Content, deployed on Vercel.',
          tags: ['Nuxt', 'Vue'],
          href: 'https://github.com/bal16/markcache',
        },
        {
          title: 'ariadm',
          description:
            'Learning Go and desktop apps with Wails — a Go core wired to a web-technology UI.',
          tags: ['Go', 'Wails'],
          href: 'https://github.com/bal16/ariadm',
        },
        {
          title: 'malash',
          description:
            'A tiny web extension that auto-scrolls any page, built with TypeScript and Vite.',
          tags: ['TypeScript', 'Web extension'],
          href: 'https://github.com/bal16/malash',
        },
      ],
    },
    {
      label: 'Coursework',
      items: [
        {
          title: 'Wave',
          description:
            'A ground-up rebuild of my OOP course music player — local library for your own files, layered architecture, and 75 tests.',
          tags: ['Python', 'CustomTkinter'],
          href: 'https://github.com/bal16/Wave-MusicPlayer',
        },
        {
          title: 'manganDa',
          description:
            'A social app where students swap affordable meal recommendations — ' +
            'Laravel + React + Inertia monolith, with a separate frontend/backend rebuild (CodeIgniter 4 API) in progress.',
          role: 'Group course project — my focus: the React (Inertia) frontend and its Laravel integration',
          tags: ['Laravel', 'React', 'Inertia'],
          href: 'https://github.com/bal16/manganDa',
        },
      ],
    },
  ],
  terminalPreview: [
    '$ help',
    'Available commands:',
    '  about            Who I am',
    '  projects         List my projects',
    '  open <slug>      Open a project case study',
    '  skills           What I work with',
    '  contact          How to reach me',
    '$ about',
    'Ahmad Hamid Balya — software developer, cloud & DevOps.',
    '$ topology nocap',
    '[ Next.js FE ] ─▶ [ Elysia API ] ─▶ [ FastAPI ML ]',
    '                        │',
    '                   [ Supabase ]',
  ],
};
