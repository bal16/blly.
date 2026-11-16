import { describe, expect, test } from 'bun:test';

import {
  featuredProjects,
  findProjectBySlug,
  playgroundGroups,
  playgroundProjects,
  projects,
} from '#/data/projects';

describe('unified project model', () => {
  test('contains all projects in one master collection', () => {
    expect(projects.length).toBe(13);
    expect(featuredProjects.length).toBe(3);
    expect(playgroundProjects.length).toBe(10);
  });

  test('ensures every project has a unique slug', () => {
    const slugs = projects.map((p) => p.slug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(slugs.length);
  });

  test('featured projects have required showcase fields', () => {
    for (const project of featuredProjects) {
      expect(project.tier).toBe('featured');
      expect(project.thumbnail).toBeDefined();
      expect(project.opsNote).toBeDefined();
      expect(project.summary.length).toBeGreaterThan(0);
    }
  });

  test('playground items derive canonical groups preserving order', () => {
    const labels = playgroundGroups.map((g) => g.label);
    expect(labels).toEqual(['Work in progress', 'Learning', 'Coursework']);

    const totalItemsInGroups = playgroundGroups.reduce(
      (sum, g) => sum + g.items.length,
      0,
    );
    expect(totalItemsInGroups).toBe(playgroundProjects.length);
  });

  test('findProjectBySlug resolves both featured and playground projects', () => {
    const spk = findProjectBySlug('spk-gis');
    expect(spk?.title).toBe('SPK GIS');
    expect(spk?.tier).toBe('featured');
    expect(spk?.demoHref).toBe('https://spk-gis.vercel.app');

    const declic = findProjectBySlug('declic');
    expect(declic?.title).toBe('declic');
    expect(declic?.tier).toBe('playground');

    const mysc = findProjectBySlug('mysc');
    expect(mysc?.demoHref).toBe('https://mysc.vercel.app');
    expect(mysc?.href).toBe('https://github.com/bal16/mysc');

    const markcache = findProjectBySlug('markcache');
    expect(markcache?.demoHref).toBe('https://markcache.vercel.app');
    expect(markcache?.href).toBe('https://github.com/bal16/markcache');

    const satpol = findProjectBySlug('satpol');
    expect(satpol?.title).toBe('Satpol PP');
    expect(satpol?.tier).toBe('playground');
    expect(satpol?.demoHref).toBe('https://satpol.vercel.app');
    expect(satpol?.href).toBe('https://github.com/bal16/satpol');

    const statibin = findProjectBySlug('statibin');
    expect(statibin?.title).toBe('Statibin');
    expect(statibin?.tier).toBe('playground');
    expect(statibin?.demoHref).toBe('https://statibin.vercel.app');
    expect(statibin?.href).toBe('https://github.com/bal16/statibin');

    const memos = findProjectBySlug('memos');
    expect(memos?.title).toBe('Memos');
    expect(memos?.tier).toBe('playground');
    expect(memos?.demoHref).toBe(
      'https://memos-note.vercel.app/memos/shares/58m5cE2nF3gkeRhvc7ByDi',
    );
    expect(memos?.href).toBe('https://github.com/bal16/memos');

    const nonExistent = findProjectBySlug('unknown-project');
    expect(nonExistent).toBeUndefined();
  });
});
