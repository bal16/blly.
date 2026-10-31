// Single source for the Selected Work accordion (sitemap §3). The array IS
// the curated list — its order is the accordion order; no featured flag in
// the single-page MVP. Fill the fields manually; the panel body still renders
// a skeleton until real case-study content is wired.
export type Project = {
  /** Short label shown on the strip and the open panel. */
  title: string;
  /** One-line impact statement. */
  summary: string;
  /** Atribusi jujur: team/thesis/capstone + fokus kontribusi. Opsional. */
  role?: string;
  tags: string[];
  /**
   * Required — every project gets a shot slot: "/shots/<slug>.png" (drop the
   * screenshot into public/shots/ later). A missing file falls back to the
   * skeleton automatically (img onError), so the path can be set up front.
   */
  thumbnail: string;
  /** Live demo, case study, or repo link. */
  href?: string;
};

export const projects: Project[] = [
  {
    title: 'NoCap.AI',
    // Sumber: README root alif40550/nocap.ai — sistem tiga layanan (fe
    // Next.js, API Elysia+Bun, ml-service FastAPI); API dibangun owner di
    // bal16/nocap.ai-API. Root = agregasi git-submodule.
    summary:
      'Social-media post analytics for small businesses — a three-service system: Next.js frontend, Elysia + Bun API, FastAPI ML service.',
    role: 'Team project — my focus: the backend API & cross-service design',
    tags: ['Bun', 'Elysia', 'FastAPI', 'Supabase'],
    thumbnail: '/shots/nocap-ai.png',
    href: 'https://github.com/alif40550/nocap.ai',
  },
  {
    title: 'SPK GIS',
    summary:
      'Thesis project: building-maintenance DSS that ranks alternatives with SAW on an interactive GIS map.',
    role: 'Thesis project — I built the Next.js + MapLibre frontend and the NestJS + Postgres backend',
    tags: ['Next.js', 'NestJS', 'Postgres', 'Docker'],
    thumbnail: '/shots/spk-gis.png',
    href: 'https://github.com/bal16/SPK-GIS',
  },
  {
    title: 'BeatWell',
    // Sumber: README root alif40550/BeatWell (Bangkit capstone C242-PS505;
    // contributors mencantumkan nama owner pada path Cloud Computing) +
    // keterangan owner 2026-10-31: selain membangun API, owner mengurus
    // budget & cloud services — bucket, VM, Cloud Run (deploy API),
    // maintenance — termasuk migrasi Cloud SQL → VM karena biaya boros.
    summary:
      'Bangkit capstone: Android app for early coronary-heart-disease risk prediction — split into API, app, and ML models.',
    role: 'Bangkit capstone (Cloud Computing path) — my focus: the API service and its cloud infrastructure (bucket, VM, Cloud Run, budget, maintenance), including a cost-driven move from Cloud SQL to a VM.',
    tags: ['API', 'Android', 'Machine Learning'],
    thumbnail: '/shots/beatwell.png',
    href: 'https://github.com/alif40550/BeatWell',
  },
];
