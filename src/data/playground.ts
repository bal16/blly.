import { playgroundGroups, type Project } from '#/data/projects';

export type PlaygroundItem = Project;

export type PlaygroundGroup = {
  label: string;
  items: PlaygroundItem[];
};

export type Playground = {
  intro: string;
  groups: PlaygroundGroup[];
  /** Commands replayed in the teaser's shell, in order. */
  terminalScript: string[];
  terminalHref?: string;
  pageHref?: string;
};

export const playground: Playground = {
  intro:
    "Coursework rebuilds, tech I'm learning, and small tools I run for fun — drawn from " +
    'the same data as the rest of the site, through one small shell. Try it: nothing here is a screenshot.',
  groups: playgroundGroups,
  terminalScript: ['help', 'about', 'topology nocap'],
};
