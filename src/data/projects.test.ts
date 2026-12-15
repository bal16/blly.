import { describe, expect, test } from 'bun:test';

import { projects } from '#/data/projects';
import {
  findProjectBySlug,
  getFeaturedProjects,
  getPlaygroundGroups,
  getPlaygroundProjects,
} from '#/data/selectors';

const featuredProjects = getFeaturedProjects(projects);
const playgroundProjects = getPlaygroundProjects(projects);
const playgroundGroups = getPlaygroundGroups(projects);

describe('unified project model', () => {
  test('contains all projects in one master collection', () => {
    expect(projects.length).toBe(15);
    expect(featuredProjects.length).toBe(3);
    expect(playgroundProjects.length).toBe(12);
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
    expect(labels).toEqual(['Shipped', 'Work in progress', 'Learning', 'Coursework']);

    const shipped = playgroundGroups.find((g) => g.label === 'Shipped');
    expect(shipped?.items.map((item) => item.slug)).toEqual(['satpol', 'mysc']);

    const inProgress = playgroundGroups.find((g) => g.label === 'Work in progress');
    expect(inProgress?.items.map((item) => item.slug)).toEqual(['thumbwave', 'declic']);

    const totalItemsInGroups = playgroundGroups.reduce(
      (sum, g) => sum + g.items.length,
      0,
    );
    expect(totalItemsInGroups).toBe(playgroundProjects.length);
  });

  test('findProjectBySlug resolves both featured and playground projects', () => {
    const spk = findProjectBySlug(projects, 'spk-gis');
    expect(spk?.title).toBe('SPK GIS');
    expect(spk?.tier).toBe('featured');
    expect(spk?.demoHref).toBe('https://spk-gis.vercel.app');

    const declic = findProjectBySlug(projects, 'declic');
    expect(declic?.title).toBe('declic');
    expect(declic?.tier).toBe('playground');

    const mysc = findProjectBySlug(projects, 'mysc');
    expect(mysc?.demoHref).toBe('https://mysc.vercel.app');
    expect(mysc?.href).toBe('https://github.com/bal16/mysc');

    const markcache = findProjectBySlug(projects, 'markcache');
    expect(markcache?.demoHref).toBe('https://markcache.vercel.app');
    expect(markcache?.href).toBe('https://github.com/bal16/markcache');

    const satpol = findProjectBySlug(projects, 'satpol');
    expect(satpol?.title).toBe('Satpol PP');
    expect(satpol?.tier).toBe('playground');
    expect(satpol?.demoHref).toBe('https://satpol.vercel.app');
    expect(satpol?.href).toBe('https://github.com/bal16/satpol');

    const statibin = findProjectBySlug(projects, 'statibin');
    expect(statibin?.title).toBe('Statibin');
    expect(statibin?.tier).toBe('playground');
    expect(statibin?.demoHref).toBe('https://statibin.vercel.app');
    expect(statibin?.href).toBe('https://github.com/bal16/statibin');

    const memos = findProjectBySlug(projects, 'memos');
    expect(memos?.title).toBe('Memos');
    expect(memos?.tier).toBe('playground');
    expect(memos?.demoHref).toBe('https://memos.blly.my.id/memos/LoruvoBxU5wutP3rR7wrEp');
    expect(memos?.href).toBe('https://github.com/bal16/memos');

    const thumbwave = findProjectBySlug(projects, 'thumbwave');
    expect(thumbwave?.title).toBe('Thumbwave');
    expect(thumbwave?.tier).toBe('playground');
    expect(thumbwave?.group).toBe('Work in progress');
    expect(thumbwave?.href).toBe('https://github.com/bal16/thumbwave');
    expect(thumbwave?.demoHref).toBeUndefined();

    const cuecubes = findProjectBySlug(projects, 'cuecubes');
    expect(cuecubes?.title).toBe('CueCubes');
    expect(cuecubes?.tier).toBe('playground');
    expect(cuecubes?.group).toBe('Learning');
    expect(cuecubes?.demoHref).toBe('https://cube.blly.my.id');
    expect(cuecubes?.href).toBe('https://github.com/bal16/cuecubes');

    const nonExistent = findProjectBySlug(projects, 'unknown-project');
    expect(nonExistent).toBeUndefined();
  });
});
