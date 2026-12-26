export type Certification = {
  label: string;
  href: string;
  issuer?: string;
};

export type ProjectTier = 'featured' | 'playground';
export type ProjectLinkKind = 'demo' | 'source';
export type PlaygroundStatus = 'shipped' | 'wip';

/**
 * Playground groups answer "how did this project come about?" — not whether it
 * is usable yet. Readiness is a separate axis: a project is `shipped` when it
 * has a live demo or a published release, otherwise it is `wip`.
 */
export const PLAYGROUND_GROUP_LABELS = ['Client work', 'Learning', 'Coursework'] as const;

export type PlaygroundGroupLabel = (typeof PLAYGROUND_GROUP_LABELS)[number];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  tier: ProjectTier;
  group?: PlaygroundGroupLabel;
  status?: PlaygroundStatus;
  role?: string;
  /** The claim beyond the summary: the infra or cross-service decision behind it. */
  opsNote?: string;
  thumbnail?: string;
  thumbnailFit?: 'cover' | 'contain';
  href?: string;
  hrefKind?: ProjectLinkKind;
  demoHref?: string;
  /** Latest GitHub release page, when the project is installable. */
  releaseUrl?: string;
};

export type PlaygroundItem = Project;

export type PlaygroundGroup = {
  label: string;
  items: PlaygroundItem[];
};

export type PlaygroundConfig = {
  intro: string;
  /** Commands replayed in the teaser's shell, in order. */
  terminalScript: string[];
  terminalHref?: string;
  pageHref?: string;
};

export type Playground = PlaygroundConfig & {
  groups: PlaygroundGroup[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Skills = {
  intro: string;
  groups: SkillGroup[];
  currently?: string[];
};
