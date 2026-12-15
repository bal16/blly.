export type Certification = {
  label: string;
  href: string;
  issuer?: string;
};

export type ProjectTier = 'featured' | 'playground';
export type ProjectLinkKind = 'demo' | 'source';

export const PLAYGROUND_GROUP_LABELS = [
  'Shipped',
  'Work in progress',
  'Learning',
  'Coursework',
] as const;

export type PlaygroundGroupLabel = (typeof PLAYGROUND_GROUP_LABELS)[number];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  tier: ProjectTier;
  group?: PlaygroundGroupLabel;
  role?: string;
  /** The claim beyond the summary: the infra or cross-service decision behind it. */
  opsNote?: string;
  thumbnail?: string;
  thumbnailFit?: 'cover' | 'contain';
  href?: string;
  hrefKind?: ProjectLinkKind;
  demoHref?: string;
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

export type SiteConfig = {
  name: string;
  role: string;
  about: {
    lead: string;
    currently?: string;
    open_to?: string;
  };
  contact: {
    email?: string;
    github: string;
    linkedin?: string;
  };
};

export type Site = SiteConfig & {
  certifications: Certification[];
};

export type PortfolioContent = {
  site: Site;
  certifications: Certification[];
  projects: Project[];
  featuredProjects: Project[];
  playgroundProjects: Project[];
  playground: Playground;
  skills: Skills;
};
