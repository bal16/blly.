// Simple-icons v16 exports (tree-shakeable)
import {
  siBun,
  siCredly,
  siDocker,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siGooglecloud,
  siJavascript,
  siLaravel,
  siNestjs,
  siNextdotjs,
  siPhp,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siVercel,
  siVuedotjs,
} from 'simple-icons';

import type { FC } from 'react';

// Custom inline SVGs for brands not in simple-icons v16
// Paths traced from official assets, viewBox 0 0 24 24

const DICODING_PATH =
  'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z';

const ELYSIA_PATH =
  'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.5 11.5c0 .83-.67 1.5-1.5 1.5H10v-3h3.5c.83 0 1.5.67 1.5 1.5zm-5-4c0 .83-.67 1.5-1.5 1.5H5.5v-3H10c.83 0 1.5.67 1.5 1.5zm5-4c0 .83-.67 1.5-1.5 1.5H10V4.5h3.5c.83 0 1.5.67 1.5 1.5z';

const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

const S3_PATH =
  'M20.913 13.147l.12-.895c.947.576 1.258.922 1.354 1.071-.16.031-.562.046-1.474-.176zm-2.174 7.988a.547.547 0 0 0-.005.073c0 .084-.207.405-1.124.768a10.28 10.28 0 0 1-1.438.432c-1.405.325-3.128.504-4.853.504-4.612 0-7.412-1.184-7.412-1.704a.547.547 0 0 0-.005-.073L1.81 5.602c.135.078.28.154.432.22';

// Create inline SVG components from simple-icons data
const createSIIcon = (icon: {
  title: string;
  path: string;
  hex: string;
}): FC<{ className?: string }> => {
  const { path } = icon;
  return function SIIcon({ className }: { className?: string }) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d={path} />
      </svg>
    );
  };
};

// Simple-icons components
const SiTypescript = createSIIcon(siTypescript);
const SiJavascript = createSIIcon(siJavascript);
const SiPython = createSIIcon(siPython);
const SiPhp = createSIIcon(siPhp);
const SiVercel = createSIIcon(siVercel);
const SiGit = createSIIcon(siGit);
const SiGithub = createSIIcon(siGithub);
const SiBun = createSIIcon(siBun);
const SiReact = createSIIcon(siReact);
const SiNextdotjs = createSIIcon(siNextdotjs);
const SiNestjs = createSIIcon(siNestjs);
const SiPrisma = createSIIcon(siPrisma);
const SiVuedotjs = createSIIcon(siVuedotjs);
const SiLaravel = createSIIcon(siLaravel);
const SiTailwindcss = createSIIcon(siTailwindcss);
const SiDocker = createSIIcon(siDocker);
const SiTerraform = createSIIcon(siTerraform);
const SiGithubactions = createSIIcon(siGithubactions);
const SiGo = createSIIcon(siGo);
const SiCredly = createSIIcon(siCredly);
const SiGooglecloud = createSIIcon(siGooglecloud);

// Custom inline SVG components
const DicodingIcon: FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d={DICODING_PATH} />
  </svg>
);

const ElysiaIcon: FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d={ELYSIA_PATH} />
  </svg>
);

const LinkedInIcon: FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d={LINKEDIN_PATH} />
  </svg>
);

const S3Icon: FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d={S3_PATH} />
  </svg>
);

// Skill -> Icon mapping
export const SKILL_ICONS: Record<string, FC<{ className?: string }>> = {
  // Languages
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  PHP: SiPhp,
  // Cloud & infrastructure
  Vercel: SiVercel,
  S3: S3Icon,
  // DevOps tooling
  'Git & GitHub': SiGithub,
  Git: SiGit,
  GitHub: SiGithub,
  Bun: SiBun,
  // Frameworks & libraries
  React: SiReact,
  'Next.js': SiNextdotjs,
  NextJS: SiNextdotjs,
  NestJS: SiNestjs,
  Nest: SiNestjs,
  Elysia: ElysiaIcon,
  Prisma: SiPrisma,
  Vue: SiVuedotjs,
  Laravel: SiLaravel,
  'Tailwind CSS': SiTailwindcss,
  Tailwind: SiTailwindcss,
  // Currently learning
  Docker: SiDocker,
  Terraform: SiTerraform,
  'GitHub Actions': SiGithubactions,
  Go: SiGo,
};

// Certification -> Icon mapping
export const CERT_ICONS: Record<string, FC<{ className?: string }>> = {
  Credly: SiCredly,
  'Google Cloud Skills Boost': SiGooglecloud,
  GCSB: SiGooglecloud,
  Dicoding: DicodingIcon,
  LinkedIn: LinkedInIcon,
  Others: LinkedInIcon,
};

// Helper to get icon for a skill (tries exact match, then case-insensitive)
export function getSkillIcon(name: string): FC<{ className?: string }> | undefined {
  return SKILL_ICONS[name] ?? SKILL_ICONS[name.toLowerCase()];
}

// Helper to get icon for a certification (tries exact match, then case-insensitive)
export function getCertIcon(label: string): FC<{ className?: string }> | undefined {
  return CERT_ICONS[label] ?? CERT_ICONS[label.toLowerCase()];
}
