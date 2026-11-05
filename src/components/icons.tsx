import { brandIcons } from '#/data/brand-icons';

import type { FC } from 'react';

// Renders a brand mark as inline SVG using currentColor, so it adapts to both
// themes and stays quiet next to the text it labels.
export const BrandIcon: FC<{
  name: BrandIconName;
  className?: string;
}> = function BrandIcon({ name, className }) {
  const data = brandIcons[name];
  if (!data) return null;
  return (
    <svg
      viewBox={data.viewBox}
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      className={className}
    >
      <g transform={data.transform}>
        {data.paths.map((path) => (
          <path key={path.slice(0, 24) + path.length} d={path} fillRule={data.fillRule} />
        ))}
      </g>
    </svg>
  );
};

export type BrandIconName = keyof typeof brandIcons;

// Skill chip label -> brand icon.
type LabelToIcon = Record<string, BrandIconName>;

const SKILL_ICON_BY_LABEL: LabelToIcon = {
  // Languages
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  Python: 'python',
  PHP: 'php',
  // Cloud & infrastructure
  Vercel: 'vercel',
  S3: 's3',
  'Google Cloud Platform': 'googlecloud',
  Supabase: 'supabase',
  // DevOps tooling
  'Git & GitHub': 'github',
  Git: 'git',
  GitHub: 'github',
  Bun: 'bun',
  // Frameworks & libraries
  React: 'react',
  'TanStack Start': 'tanstack',
  'Next.js': 'nextjs',
  NestJS: 'nestjs',
  Elysia: 'elysia',
  Prisma: 'prisma',
  Drizzle: 'drizzle',
  Vue: 'vue',
  Nuxt: 'nuxt',
  Laravel: 'laravel',
  'Tailwind CSS': 'tailwindcss',
  // Currently learning
  Docker: 'docker',
  Terraform: 'terraform',
  'GitHub Actions': 'githubactions',
  Go: 'go',
  'React Native': 'reactnative',
  SolidJS: 'solid',
};

// Certification link label -> brand icon.
const CERT_ICON_BY_LABEL: LabelToIcon = {
  Credly: 'credly',
  'Google Cloud Skills Boost': 'googlecloud',
  Dicoding: 'dicoding',
  Others: 'linkedin',
};

function iconByLabel(map: LabelToIcon, label: string): BrandIconName | undefined {
  if (label in map) return map[label];
  const key = Object.keys(map).find(
    (candidate) => candidate.toLowerCase() === label.toLowerCase(),
  );
  return key ? map[key] : undefined;
}

export function getSkillIcon(item: string): BrandIconName | undefined {
  return iconByLabel(SKILL_ICON_BY_LABEL, item);
}

export function getCertIcon(label: string): BrandIconName | undefined {
  return iconByLabel(CERT_ICON_BY_LABEL, label);
}
