export type TopologyDiagram = {
  desktop: string[];
  mobile: string[];
};

// Desktop diagrams are capped at 80 chars. TerminalOutputView shows the mobile
// variant below a 36rem container and auto-shrinks the font above it, so a wider
// desktop drawing would become uncomfortably small to read.
export const NOCAP_TOPOLOGY_DIAGRAM = [
  '┌───────────────┐  presign API  ┌───────────────┐   analyze   ┌────────────────┐',
  '│ Next.js       │◀─────────────▶│ Elysia + Bun  │────────────▶│ FastAPI        │',
  '│ Frontend      │  analytics    │ API Gateway   │◀────────────│ ML Service     │',
  '└───────┬───────┘               └───────┬───────┘ prediction  └────────────────┘',
  '        │                               │',
  '        │ direct S3 PUT                 │ metadata',
  '        ▼                               ▼',
  '┌───────────────┐             ┌───────────────┐',
  '│ Supabase S3   │◀── reads ───│ Supabase      │',
  '│ (Storage)     │             │ (Postgres)    │',
  '└───────────────┘             └───────────────┘',
  '',
  'NoCap.AI — social-media post analytics for small businesses.',
];

export const NOCAP_TOPOLOGY_MOBILE_DIAGRAM = [
  '┌─────────────────────────┐',
  '│ Next.js Frontend        │',
  '└─────┬─────────────┬─────┘',
  '      │ 1. presign  │ 2. direct PUT',
  '┌─────▼───────┐ ┌───▼───────┐',
  '│ Elysia API  │ │Supabase S3│',
  '└──┬────────┬─┘ │ (Storage) │',
  '   │ DB     │   └───────────┘',
  '   │        │ ML infer',
  '┌──▼───┐ ┌──▼─────────┐',
  '│Postgr│ │FastAPI (ML)│',
  '└──────┘ └────────────┘',
  '',
  'NoCap.AI — social analytics for SMBs.',
];

export const BEATWELL_TOPOLOGY_DIAGRAM = [
  '                  GitHub',
  '                    │ ci/cd',
  '             ┌──────▼──────┐',
  '             │ Cloud Build │── deploys ──┐',
  '             └─────────────┘             │',
  '                                         ▼',
  '┌────────────┐   request    ┌────────────────────┐  read/write  ┌──────────────┐',
  '│ Mobile App │◀────────────▶│     Cloud Run      │◀────────────▶│Cloud Storage │',
  '│ (End User) │   response   │  API & AI Service  │              │(model+image) │',
  '└────────────┘              └─────────┬──────────┘              └──────────────┘',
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

export const SPK_GIS_TOPOLOGY_DIAGRAM = [
  '┌─────────────────────┐       HTTP / REST        ┌─────────────────────┐',
  '│  Next.js Frontend   │─────────────────────────▶│  NestJS API         │',
  '│  + MapLibre (GIS)   │◀─────────────────────────│  (SAW scoring core) │',
  '└─────────────────────┘   scored alternatives    └──────────┬──────────┘',
  '                                                            │ Prisma ORM',
  '                                                   ┌────────▼──────────┐',
  '                                                   │  Postgres DB      │',
  '                                                   │  (spatial & eval) │',
  '                                                   └───────────────────┘',
  '',
  'SPK GIS — building-maintenance DSS with SAW scoring on an interactive GIS map.',
];

export const SPK_GIS_TOPOLOGY_MOBILE_DIAGRAM = [
  '┌─────────────────────────┐',
  '│ Next.js + MapLibre      │',
  '│ (Interactive GIS map)   │',
  '└────────────┬────────────┘',
  '             │ HTTP (geo + criteria)',
  '┌────────────▼────────────┐',
  '│ NestJS API              │',
  '│ (SAW scoring engine)    │',
  '└────────────┬────────────┘',
  '             │ Prisma ORM',
  '┌────────────▼────────────┐',
  '│ Postgres Database       │',
  '│ (spatial & alternatives)│',
  '└─────────────────────────┘',
  '',
  'SPK GIS — building DSS with SAW on GIS.',
];

export const DECLIC_TOPOLOGY_DIAGRAM = [
  '┌─────────────────┐       1. presigned URL API       ┌─────────────────┐',
  '│ TanStack Start  │◀─────────────────────────────────▶│   NestJS API    │',
  '│ (Web Frontend)  │           exhibitions            │ (Gallery Core)  │',
  '└────────┬────────┘                                  └────────┬────────┘',
  '         │ 2. direct upload                                   │ 3. dispatch job',
  '         │    (presigned PUT)                                 ▼',
  '         ▼                                           ┌─────────────────┐',
  '┌─────────────────┐    4. fetch, thumb & blurhash    │  Image Worker   │',
  '│   S3 Storage    │◀─────────────────────────────────┤ (Sharp Engine)  │',
  '│ (Photos & CDN)  │    5. upload thumbnail           └────────┬────────┘',
  '└─────────────────┘                                           │ 6. save metadata',
  '         ▲                                                    │    (blurhash)',
  '         │                                                    ▼',
  '         └──────────── reads photos with blurhash ───┌─────────────────┐',
  '                                                     │    Postgres     │',
  '                                                     │  (Exhibitions)  │',
  '                                                     └─────────────────┘',
  '',
  'declic — photo-exhibition and gallery platform for photography communities.',
];

export const DECLIC_TOPOLOGY_MOBILE_DIAGRAM = [
  '┌─────────────────────────┐',
  '│ TanStack Start Frontend │',
  '└─────┬─────────────┬─────┘',
  '      │ 1. presign  │ 2. direct PUT',
  '┌─────▼───────┐ ┌───▼───────┐',
  '│ NestJS API  │ │S3 Storage │',
  '└─────┬───────┘ │(Photos)   │',
  '      │ 3. job  └───▲───────┘',
  '┌─────▼───────┐     │ 4. thumb',
  '│Image Worker │─────┘',
  '│(Blurhash)   │─────┐ 5. meta',
  '└─────────────┘     ▼',
  '             ┌─────────────┐',
  '             │ Postgres DB │',
  '             └─────────────┘',
  '',
  'declic — photo-exhibition & gallery platform.',
];

export const SATPOL_TOPOLOGY_DIAGRAM = [
  '                    GitHub push',
  '                         │',
  '                         ▼',
  '           ┌───────────────────────────┐',
  '           │  Vercel build             │',
  '           │  Vite assets + Composer   │',
  '           └─────────────┬─────────────┘',
  '                         │ container (FrankenPHP)',
  '                         ▼',
  '┌────────────┐   HTTP   ┌────────────────────────┐   SQL    ┌──────────────────┐',
  '│  Browser   │─────────▶│  FrankenPHP (Caddy)    │─────────▶│  PostgreSQL      │',
  '│  Blade UI  │◀─────────│  Laravel 12 app        │◀─────────│  (Neon / local)  │',
  '└────────────┘   HTML   └───────────┬────────────┘          └──────────────────┘',
  '                                    │ S3 API (images)',
  '                        ┌───────────▼────────────┐',
  '                        │  Object storage        │',
  '                        │  Neon / Silo (S3)      │',
  '                        └────────────────────────┘',
  '',
  'satpol — Laravel 12 profile site for Satpol PP Semarang.',
];

export const SATPOL_TOPOLOGY_MOBILE_DIAGRAM = [
  '┌─────────────────────────┐',
  '│ Browser (Blade + Vite)  │',
  '└────────────┬────────────┘',
  '             │ HTTP',
  '┌────────────▼────────────┐',
  '│ FrankenPHP (Caddy)      │',
  '│ Laravel 12 app          │',
  '└─────┬─────────────┬─────┘',
  '      │ SQL         │ S3 API',
  '┌─────▼───────┐┌────▼────────┐',
  '│ PostgreSQL  ││Object Store │',
  '│(Neon/local) ││(Neon/Silo)  │',
  '└─────────────┘└─────────────┘',
  '',
  'satpol — Laravel on FrankenPHP.',
];

export const MEMOS_TOPOLOGY_DIAGRAM = [
  '┌──────────────────┐   HTTPS / Connect   ┌────────────────────────┐',
  '│ Linux CLI        │◀───────────────────▶│ Memos API              │',
  '│ quick capture    │   push / pull sync  │ CasaOS personal server │',
  '│ local .md mirror │                     └───────────┬────────────┘',
  '└──────────────────┘                                 │ SQL + S3',
  '                                         ┌───────────▼────────────┐',
  '                                         │ Neon Postgres          │',
  '                                         │ + Object Storage (S3)  │',
  '                                         └────────────────────────┘',
  '',
  'Memos — self-hosted on CasaOS; web/PWA/Android are clients.',
];

export const MEMOS_TOPOLOGY_MOBILE_DIAGRAM = [
  '┌───────────────────────────┐',
  '│ Linux CLI (capture)       │',
  '│ local .md mirror          │',
  '└────────────┬──────────────┘',
  '             │ HTTPS sync',
  '┌────────────▼──────────────┐',
  '│ Memos API                 │',
  '│ CasaOS personal server    │',
  '└─────┬─────────────┬───────┘',
  '      │ SQL         │ S3',
  '┌─────▼───────┐┌────▼────────┐',
  '│Neon Postgres││Neon Storage │',
  '└─────────────┘└─────────────┘',
  '',
  'Memos — self-hosted on CasaOS + Linux sync.',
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
  spk: {
    desktop: SPK_GIS_TOPOLOGY_DIAGRAM,
    mobile: SPK_GIS_TOPOLOGY_MOBILE_DIAGRAM,
  },
  declic: {
    desktop: DECLIC_TOPOLOGY_DIAGRAM,
    mobile: DECLIC_TOPOLOGY_MOBILE_DIAGRAM,
  },
  satpol: {
    desktop: SATPOL_TOPOLOGY_DIAGRAM,
    mobile: SATPOL_TOPOLOGY_MOBILE_DIAGRAM,
  },
  memos: {
    desktop: MEMOS_TOPOLOGY_DIAGRAM,
    mobile: MEMOS_TOPOLOGY_MOBILE_DIAGRAM,
  },
};

export const TOPOLOGY_ALIASES: Record<string, string> = {
  'spk-gis': 'spk',
  'nocap-ai': 'nocap',
};
