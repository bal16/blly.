export type PlaygroundItem = {
  title: string;
  /** Satu kalimat — disusun dari README/keterangan owner, bukan karangan. */
  description: string;
  /** Atribusi jujur untuk proyek grup (mis. coursework kelompok). Opsional. */
  role?: string;
  tags: string[];
  /**
   * Link repo yang publik. Kosong = baris non-klik (repo belum publik) —
   * pola data-driven, tanpa dead link.
   */
  href?: string;
};

export type PlaygroundGroup = {
  /** Label grup (dirender uppercase): work in progress / learning / coursework. */
  label: string;
  items: PlaygroundItem[];
};

export type Playground = {
  /** Pengantar section — copy.md §9. */
  intro: string;
  groups: PlaygroundGroup[];
  /**
   * Baris awal terminal (transcript demo) — konten dari copy.md §13. Baris
   * berawalan `$ ` dirender sebagai perintah; sisanya output.
   */
  terminalPreview: string[];
  /**
   * Fase 2 — tombol "Open the terminal" muncul saat overlay terminal ada.
   * MVP: kosong/undefined = tidak dirender.
   */
  terminalHref?: string;
  /** Fase 2 — tombol "Explore the playground" muncul saat /playground ada. */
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
          // Sumber: keterangan owner (root bal16/declic masih private) + mirror
          // publik bal16/declic-web ("read-only mirror of bal16/declic
          // apps/web"). Link menunjuk mirror; repo utama menyusul bila publik.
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
          // Sumber: keterangan owner (README masih template Nuxt starter);
          // fakta repo: content/ + content.config.ts (Nuxt Content), live di
          // markcache.vercel.app.
          description:
            'Learning Vue templating through Nuxt — a small content-driven site built with Nuxt Content, deployed on Vercel.',
          tags: ['Nuxt', 'Vue'],
          href: 'https://github.com/bal16/markcache',
        },
        {
          title: 'ariadm',
          // Sumber: keterangan owner (README masih template Wails); fakta repo:
          // wails.json + app.go + frontend/ — desktop app dengan Go + Wails.
          description:
            'Learning Go and desktop apps with Wails — a Go core wired to a web-technology UI.',
          tags: ['Go', 'Wails'],
          href: 'https://github.com/bal16/ariadm',
        },
        {
          title: 'malash',
          // Sumber: README bal16/malash ("web extension for autoscrolling").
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
          // Sumber: README bal16/Wave-MusicPlayer — local music player
          // (CustomTkinter + SQLite, 75 tests, arsitektur layered); __old/ =
          // proyek Tkinter/pygame OOP lama, repo fork dari tugasPBO.
          description:
            'A ground-up rebuild of my OOP course music player — local library for your own files, layered architecture, and 75 tests.',
          tags: ['Python', 'CustomTkinter'],
          href: 'https://github.com/bal16/Wave-MusicPlayer',
        },
        {
          title: 'manganDa',
          // Sumber: README bal16/manganDa (project RPL semester 4, 5
          // contributors) + keterangan owner: fokus React frontend (Inertia)
          // serta setup/integrasi Laravel-Inertia-React; rebuild fe/be
          // terpisah (API CodeIgniter 4) sedang WIP.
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
