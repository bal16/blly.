export type PlaygroundItem = {
  title: string;
  description: string;
  role?: string;
  tags: string[];
  href?: string;
  hrefKind?: 'demo' | 'source';
};

export type PlaygroundGroup = {
  label: string;
  items: PlaygroundItem[];
};

export type Playground = {
  intro: string;
  groups: PlaygroundGroup[];
  /** Commands replayed in the teaser's shell, in order. */
  terminalScript: string[];
  terminalHref?: string;
  pageHref?: string;
};

export const playground: Playground = {
  intro:
    "Coursework rebuilds, tech I'm learning, and small tools I run for fun — drawn from " +
    'the same data as the rest of the site, through one small shell. Try it: nothing here is a screenshot.',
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
          hrefKind: 'source',
        },
        {
          title: 'mysc',
          description:
            'A fast, responsive score counter for badminton and other short games, built with React, Vite, and Tailwind CSS.',
          tags: ['React', 'Vite', 'Tailwind CSS'],
          href: 'https://mysc.vercel.app',
          hrefKind: 'demo',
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
          tags: ['Nuxt', 'Vue', 'markdown'],
          href: 'https://markcache.vercel.app',
          hrefKind: 'demo',
        },
        {
          title: 'ariadm',
          description:
            'Learning Go and desktop apps with Wails — a Go core wired to a web-technology UI.',
          tags: ['Go', 'Wails', 'SQLite', 'SolidJS', 'TailwindCSS'],
          href: 'https://github.com/bal16/ariadm',
          hrefKind: 'source',
        },
        {
          title: 'malash',
          description:
            'A tiny web extension that auto-scrolls any page, built with TypeScript and Vite.',
          tags: ['SolidJS', 'TypeScript', 'Web extension', 'Vite', 'TailwindCSS'],
          href: 'https://github.com/bal16/malash',
          hrefKind: 'source',
        },
      ],
    },
    {
      label: 'Coursework',
      items: [
        {
          title: 'Wave MusicPlayer',
          description:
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
        },
        {
          title: 'manganDa',
          description:
            'A social app where students swap affordable meal recommendations — ' +
            'Laravel + React + Inertia monolith, with a separate frontend/backend rebuild (CodeIgniter 4 API) in progress.',
          role: 'Group course project — my focus: the React (Inertia) frontend and its Laravel integration',
          tags: [
            'Laravel',
            'React',
            'Inertia',
            'JavaScript',
            'PHP',
            'MySQL',
            'TailwindCSS',
          ],
          href: 'https://github.com/bal16/manganDa',
          hrefKind: 'source',
        },
      ],
    },
  ],
  terminalScript: ['help', 'about', 'topology nocap'],
};
