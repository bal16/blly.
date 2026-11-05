export type TopologyDiagram = {
  desktop: string[];
  mobile: string[];
};

export const NOCAP_TOPOLOGY_DIAGRAM = [
  '┌─────────────────┐     ┌─────────────────┐     ┌──────────────────┐',
  '│  Next.js        │────▶│  Elysia + Bun   │────▶│  FastAPI         │',
  '│  Frontend       │     │  API            │     │  ML service      │',
  '└─────────────────┘     └────────┬────────┘     └──────────────────┘',
  '                                 │',
  '                        ┌────────▼────────┐',
  '                        │  Supabase       │',
  '                        │  (Postgres, S3) │',
  '                        └─────────────────┘',
  '',
  'NoCap.AI — social-media post analytics for small businesses.',
];

export const NOCAP_TOPOLOGY_MOBILE_DIAGRAM = [
  '┌─────────────────────────┐',
  '│ Next.js Frontend        │',
  '└────────────┬────────────┘',
  '             │ HTTP req',
  '┌────────────▼────────────┐',
  '│ Elysia + Bun API        │',
  '└─────┬─────────────┬─────┘',
  '      │ DB / S3     │ ML infer',
  '┌─────▼───────┐┌────▼───────┐',
  '│ Supabase    ││  FastAPI   │',
  '│(Postgres,S3)││(ML service)│',
  '└─────────────┘└────────────┘',
  '',
  'NoCap.AI — social analytics for SMB.',
];

export const BEATWELL_TOPOLOGY_DIAGRAM = [
  '                  GitHub',
  '                    │ ci/cd',
  '             ┌──────▼──────┐',
  '             │ Cloud Build │── deploys ──┐',
  '             └─────────────┘             │',
  '                                         ▼',
  '┌────────────┐   request    ┌────────────────────┐  read/write  ┌───────────────┐',
  '│ Mobile App │◀────────────▶│     Cloud Run      │◀────────────▶│ Cloud Storage │',
  '│ (End User) │   response   │  API & AI Service  │              │ (model+image) │',
  '└────────────┘              └─────────┬──────────┘              └───────────────┘',
  '                                      │ SQL',
  '                             ┌────────▼─────────┐    logs, alerts',
  '                             │ Compute Engine   │──────────────▶┌──────────────┐',
  '                             │ (SQL Server)     │               │Cloud Logging │',
  '                             └──────────────────┘               │  monitoring  │',
  '                                                                └──────────────┘',
  '',
  'BeatWell — capstone: early coronary-heart-disease risk prediction on GCP.',
];

export const BEATWELL_TOPOLOGY_MOBILE_DIAGRAM = [
  '         GitHub',
  '           │ ci/cd',
  '    ┌──────▼──────┐',
  '    │ Cloud Build │── deploys ──┐',
  '    └─────────────┘             │',
  '                                ▼',
  '    ┌───────────────────────────┐',
  '    │ Mobile App (End User)     │',
  '    └─────────────┬─────────────┘',
  '                  │ req / res',
  '    ┌─────────────▼─────────────┐',
  '    │ Cloud Run                 │',
  '    │ (API & AI Service)        │',
  '    └──────┬─────────────┬──────┘',
  'read/write │             │ SQL',
  '    ┌──────▼──────┐┌─────▼──────┐',
  '    │Cloud Storage││Compute Eng.│',
  '    │(model+image)││(SQL Server)│',
  '    └─────────────┘└─────┬──────┘',
  '                         │ logs',
  '                  ┌──────▼──────┐',
  '                  │Cloud Logging│',
  '                  └─────────────┘',
  '',
  'BeatWell — early CHD risk prediction on GCP.',
];

export const TOPOLOGY_DIAGRAMS: Record<string, TopologyDiagram> = {
  nocap: {
    desktop: NOCAP_TOPOLOGY_DIAGRAM,
    mobile: NOCAP_TOPOLOGY_MOBILE_DIAGRAM,
  },
  beatwell: {
    desktop: BEATWELL_TOPOLOGY_DIAGRAM,
    mobile: BEATWELL_TOPOLOGY_MOBILE_DIAGRAM,
  },
};
