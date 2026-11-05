export const NOCAP_TOPOLOGY_DIAGRAM = [
  '┌─────────────────┐     ┌─────────────────┐     ┌──────────────────┐',
  '│  Next.js        │────▶│  Elysia + Bun   │────▶│  FastAPI         │',
  '│  Frontend       │     │  API            │     │  ML service      │',
  '└─────────────────┘     └────────┬────────┘     └──────────────────┘',
  '                                 │',
  '                        ┌────────▼────────┐',
  '                        │  Supabase       │',
  '                        │  (Postgres)     │',
  '                        └─────────────────┘',
  '',
  'NoCap.AI — social-media post analytics for small businesses.',
];

export const BEATWELL_TOPOLOGY_DIAGRAM = [
  '                  GitHub',
  '                    │ ci/cd',
  '             ┌──────▼──────┐',
  '             │ Cloud Build │── deploys ──┐',
  '             └─────────────┘             │',
  '                                         ▼',
  '┌──────────┐   request    ┌───────────────────┐  read/write  ┌───────────────┐',
  '│ End User │◀────────────▶│  Cloud Run (API)  │◀────────────▶│ Cloud Storage │',
  '└──────────┘   response  └────────▼──────────┘ (model+image) └───────────────┘',
  '                                 │ SQL',
  '                        ┌────────▼─────────┐    logs, alerts',
  '                        │ Compute Engine   │──────────────▶┌──────────────┐',
  '                        │ (SQL Server)     │               │Cloud Logging │',
  '                        └──────────────────┘               │  monitoring  │',
  '                                                           └──────────────┘',
  '',
  'BeatWell — capstone: early coronary-heart-disease risk prediction on GCP.',
];

export const TOPOLOGY_DIAGRAMS: Record<string, string[]> = {
  nocap: NOCAP_TOPOLOGY_DIAGRAM,
  beatwell: BEATWELL_TOPOLOGY_DIAGRAM,
};
