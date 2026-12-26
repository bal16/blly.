import { certifications } from '#/data/certifications';
import { playgroundConfig } from '#/data/playground';
import { projects } from '#/data/projects';
import {
  findProjectBySlug,
  getFeaturedProjects,
  getPlaygroundGroups,
  getPlaygroundProjects,
} from '#/data/selectors';
import { siteConfig } from '#/data/site';
import { skills } from '#/data/skills';

import type {
  Certification,
  Playground,
  PlaygroundConfig,
  PortfolioContent,
  Project,
  Site,
  SiteConfig,
  Skills,
} from '#/data/types';

export type {
  Certification,
  Playground,
  PlaygroundConfig,
  PlaygroundGroup,
  PlaygroundGroupLabel,
  PlaygroundItem,
  PlaygroundStatus,
  PortfolioContent,
  Project,
  ProjectLinkKind,
  ProjectTier,
  Site,
  SiteConfig,
  SkillGroup,
  Skills,
} from '#/data/types';

/**
 * Adapter contract for portfolio content.
 * Swap `staticContentSource` with a CMS/database implementation without
 * changing route loaders or UI consumers.
 */
export interface ContentSource {
  getSiteConfig(): Promise<SiteConfig>;
  getCertifications(): Promise<Certification[]>;
  getProjects(): Promise<Project[]>;
  getSkills(): Promise<Skills>;
  getPlaygroundConfig(): Promise<PlaygroundConfig>;
}

export const staticContentSource: ContentSource = {
  async getSiteConfig() {
    return siteConfig;
  },
  async getCertifications() {
    return certifications;
  },
  async getProjects() {
    return projects;
  },
  async getSkills() {
    return skills;
  },
  async getPlaygroundConfig() {
    return playgroundConfig;
  },
};

export function createContentRepository(source: ContentSource) {
  async function getCertifications(): Promise<Certification[]> {
    return source.getCertifications();
  }

  async function getSite(): Promise<Site> {
    const [config, certs] = await Promise.all([
      source.getSiteConfig(),
      source.getCertifications(),
    ]);
    return {
      ...config,
      certifications: certs,
    };
  }

  async function getProjects(): Promise<Project[]> {
    return source.getProjects();
  }

  async function getFeaturedProjectsList(): Promise<Project[]> {
    return getFeaturedProjects(await source.getProjects());
  }

  async function getPlaygroundProjectsList(): Promise<Project[]> {
    return getPlaygroundProjects(await source.getProjects());
  }

  async function getPlayground(): Promise<Playground> {
    const [config, allProjects] = await Promise.all([
      source.getPlaygroundConfig(),
      source.getProjects(),
    ]);
    return {
      ...config,
      groups: getPlaygroundGroups(allProjects),
    };
  }

  async function getProjectBySlug(slug: string): Promise<Project | undefined> {
    return findProjectBySlug(await source.getProjects(), slug);
  }

  async function getSkills(): Promise<Skills> {
    return source.getSkills();
  }

  async function getPortfolioContent(): Promise<PortfolioContent> {
    const [siteConf, certs, allProjects, skillsData, playgroundConf] = await Promise.all([
      source.getSiteConfig(),
      source.getCertifications(),
      source.getProjects(),
      source.getSkills(),
      source.getPlaygroundConfig(),
    ]);

    return {
      site: {
        ...siteConf,
        certifications: certs,
      },
      certifications: certs,
      projects: allProjects,
      featuredProjects: getFeaturedProjects(allProjects),
      playgroundProjects: getPlaygroundProjects(allProjects),
      playground: {
        ...playgroundConf,
        groups: getPlaygroundGroups(allProjects),
      },
      skills: skillsData,
    };
  }

  return {
    getSite,
    getCertifications,
    getProjects,
    getFeaturedProjects: getFeaturedProjectsList,
    getPlaygroundProjects: getPlaygroundProjectsList,
    getPlayground,
    getProjectBySlug,
    getSkills,
    getPortfolioContent,
  };
}

export const contentRepository = createContentRepository(staticContentSource);

export const {
  getSite,
  getCertifications,
  getProjects,
  getFeaturedProjects: getFeaturedProjectsAsync,
  getPlaygroundProjects: getPlaygroundProjectsAsync,
  getPlayground,
  getProjectBySlug,
  getSkills,
  getPortfolioContent,
} = contentRepository;

/**
 * Synchronous snapshot of static seed content for non-loader modules
 * (e.g. client-side terminal commands and unit tests) during transition.
 */
export const staticContent: PortfolioContent = {
  site: {
    ...siteConfig,
    certifications,
  },
  certifications,
  projects,
  featuredProjects: getFeaturedProjects(projects),
  playgroundProjects: getPlaygroundProjects(projects),
  playground: {
    ...playgroundConfig,
    groups: getPlaygroundGroups(projects),
  },
  skills,
};
