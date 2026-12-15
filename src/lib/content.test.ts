import { describe, expect, test } from 'bun:test';

import {
  type ContentSource,
  createContentRepository,
  getPortfolioContent,
  getProjectBySlug,
  staticContent,
} from '#/lib/content';

describe('content DAL', () => {
  test('hydrates full portfolio content from static source', async () => {
    const content = await getPortfolioContent();

    expect(content.site.name).toBe(staticContent.site.name);
    expect(content.site.certifications).toEqual(content.certifications);
    expect(content.projects.length).toBe(15);
    expect(content.featuredProjects.length).toBe(3);
    expect(content.playgroundProjects.length).toBe(12);
    expect(content.playground.groups.map((g) => g.label)).toEqual([
      'Shipped',
      'Work in progress',
      'Learning',
      'Coursework',
    ]);
    expect(content.skills.groups.length).toBeGreaterThan(0);
  });

  test('resolves project by slug through repository', async () => {
    const spk = await getProjectBySlug('spk-gis');
    expect(spk?.title).toBe('SPK GIS');
    expect(await getProjectBySlug('missing-slug')).toBeUndefined();
  });

  test('supports swapping ContentSource for a custom CMS adapter', async () => {
    const mockSource: ContentSource = {
      async getSiteConfig() {
        return {
          name: 'Test User',
          role: 'Engineer',
          about: { lead: 'Lead text' },
          contact: { github: 'https://github.com/example' },
        };
      },
      async getCertifications() {
        return [{ label: 'Cert', href: 'https://example.com/cert' }];
      },
      async getProjects() {
        return [
          {
            slug: 'cms-demo',
            title: 'CMS Demo',
            summary: 'Loaded from custom source',
            tags: ['CMS'],
            tier: 'playground',
            group: 'Learning',
          },
        ];
      },
      async getSkills() {
        return {
          intro: 'Skills intro',
          groups: [{ label: 'Core', items: ['TypeScript'] }],
        };
      },
      async getPlaygroundConfig() {
        return {
          intro: 'Playground intro',
          terminalScript: ['help'],
        };
      },
    };

    const repo = createContentRepository(mockSource);
    const content = await repo.getPortfolioContent();

    expect(content.site.name).toBe('Test User');
    expect(content.site.certifications).toHaveLength(1);
    expect(content.featuredProjects).toHaveLength(0);
    expect(content.playgroundProjects).toHaveLength(1);
    expect(content.playground.groups).toEqual([
      {
        label: 'Learning',
        items: [
          {
            slug: 'cms-demo',
            title: 'CMS Demo',
            summary: 'Loaded from custom source',
            tags: ['CMS'],
            tier: 'playground',
            group: 'Learning',
          },
        ],
      },
    ]);
  });
});
