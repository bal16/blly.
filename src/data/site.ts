export type Site = {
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
};

export const site: Site = {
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
};
