export type Site = {
  /** Nama lengkap — dipakai hero, footer, dan terminal. */
  name: string;
  /** Satu baris positioning — dipakai terminal (`about`, `neofetch`). */
  role: string;
  about: {
    /** Dua kalimat pembuka — fakta yang siap tampil. */
    lead: string;
    /**
     * Kalimat "Right now I'm ..." — opsional.
     * Isi saat siap (English); kosong/undefined = tidak dirender.
     * Contoh: "Right now I'm building the deploy pipeline for this site and learning Terraform."
     */
    currently?: string;
  };
  /** Kontak — field opsional: kosong = elemen tidak dirender (data-driven). */
  contact: {
    /** Email publik — tampil besar + tombol copy; kosong = disembunyikan. */
    email?: string;
    /** Profil GitHub publik. */
    github: string;
    /** URL profil LinkedIn publik; kosong = link disembunyikan. */
    linkedin?: string;
  };
};

export const site: Site = {
  name: 'Ahmad Hamid Balya',
  role: 'Software developer and Cloud & DevOps engineer',
  about: {
    lead:
      "I'm a fresh IT graduate who enjoys building software and caring about what happens " +
      "after the code is written: how it's deployed, monitored, and kept running. " +
      "I'm looking for a junior software, cloud, or DevOps role where I can keep learning.",
    // Draf 2026-10-31 dari arah proyek (rencana Playground: container, IaC,
    // monitoring) — revisi owner bila fokusnya bergeser.
    currently:
      "Right now I'm deepening my cloud and DevOps fundamentals — containers, " +
      "infrastructure as code, and CI/CD — and putting them to work on this site's own deployment.",
  },
  contact: {
    // Terisi owner 2026-10-31 — tampil di section #contact (email besar +
    // copy + chip), footer, dan baris bawah sheet mobile (pola data-driven:
    // menghapus field = elemen ikut hilang, tanpa dead link).
    email: 'ahmadhamidbalya@gmail.com',
    github: 'https://github.com/bal16',
    linkedin: 'https://www.linkedin.com/in/ahmad-hamid-balya-17313b327/',
  },
};
