export type PlaygroundExperiment = {
  title: string;
  /** Satu kalimat — disusun dari README/deskripsi repo, bukan karangan. */
  description: string;
  /** Atribusi jujur: team/thesis, apa fokus kontribusi. Opsional. */
  role?: string;
  tags: string[];
  /** Link repo/demo yang publik. */
  href: string;
};

export type Playground = {
  /** Pengantar section — copy.md §9. */
  intro: string;
  experiments: PlaygroundExperiment[];
  /**
   * Baris mock terminal (non-interaktif) — konten dari copy.md §13 supaya
   * konsisten dengan terminal asli ketika overlay dibangun.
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
  intro: 'Where I experiment. Try the terminal, or poke around the things I run for fun.',
  experiments: [
    {
      title: 'template-cv',
      // Sumber: README bal16/template-cv — template LaTeX dua mode (ATS/Modern)
      // × dua bahasa (EN/ID), build satu perintah + validasi ATS, Nix flake.
      description:
        'An ATS-friendly LaTeX CV template with a one-command build — dual layout (ATS/Modern) and language (EN/ID) modes, plus a script that checks the ATS output.',
      tags: ['LaTeX', 'Shell', 'Nix'],
      href: 'https://github.com/bal16/template-cv',
    },
    {
      title: 'phising-simulator',
      // Sumber: README bal16/phising-simulator — prank edukasi (halaman giveaway
      // palsu Mobile Legends); demo live di mo-mobilelegend.vercel.app.
      description:
        'An educational phishing prank: a fake Mobile Legends giveaway page that shows how easily a fake form harvests credentials.',
      tags: ['Next.js', 'Supabase', 'TypeScript'],
      href: 'https://github.com/bal16/phising-simulator',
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
