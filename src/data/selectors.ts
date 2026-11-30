import {
  PLAYGROUND_GROUP_LABELS,
  type PlaygroundGroup,
  type Project,
} from '#/data/types';

export function getFeaturedProjects(projects: readonly Project[]): Project[] {
  return projects.filter((project) => project.tier === 'featured');
}

export function getPlaygroundProjects(projects: readonly Project[]): Project[] {
  return projects.filter((project) => project.tier === 'playground');
}

export function getPlaygroundGroups(projects: readonly Project[]): PlaygroundGroup[] {
  const playgroundItems = getPlaygroundProjects(projects);
  return PLAYGROUND_GROUP_LABELS.map((label) => ({
    label,
    items: playgroundItems.filter((project) => project.group === label),
  })).filter((group) => group.items.length > 0);
}

export function findProjectBySlug(
  projects: readonly Project[],
  slug: string,
): Project | undefined {
  const normalized = slug.toLowerCase().trim();
  return projects.find(
    (project) =>
      project.slug === normalized || project.title.toLowerCase() === normalized,
  );
}
