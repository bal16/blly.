export type SkillGroup = {
  /** Label kelompok sesuai copy.md §8 (sentence case). */
  label: string;
  items: string[];
};

export type Skills = {
  /** Pengantar section — copy.md §8. */
  intro: string;
  /** Empat kelompok utama; kelompok dengan items kosong tidak dirender. */
  groups: SkillGroup[];
  /**
   * Baris "Currently learning" — opsional.
   * Dirender sebagai chip dashed; kosong/undefined = tidak dirender.
   */
  currently?: string[];
};

// Isi draf 2026-10-31, disusun dari bukti publik: repo GitHub (bal16) dan
// stack situs ini (src/, package.json). Diverifikasi owner — hapus/tambah
// bebas; catatan copy.md §8: hanya yang benar-benar dipakai dan bisa
// dijelaskan.
export const skills: Skills = {
  intro: "The tools I use most, and what I'm learning next.",
  groups: [
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'PHP'] },
    { label: 'Cloud & infrastructure', items: ['Vercel', 'S3'] },
    { label: 'DevOps tooling', items: ['Git & GitHub', 'Bun'] },
    {
      label: 'Frameworks & libraries',
      items: [
        'React',
        'Next.js',
        'NestJS',
        'Elysia',
        'Prisma',
        'Vue',
        'Laravel',
        'Tailwind CSS',
      ],
    },
  ],
  // Sedang dipelajari — selaras rencana Playground (sitemap §3: container,
  // IaC, monitoring) dan repo belajar-go-auth. Konfirmasi owner.
  currently: ['Docker', 'Terraform', 'GitHub Actions', 'Go'],
};
