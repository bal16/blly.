import type { PlaygroundConfig } from '#/data/types';

export type {
  Playground,
  PlaygroundConfig,
  PlaygroundGroup,
  PlaygroundItem,
} from '#/data/types';

export const playgroundConfig: PlaygroundConfig = {
  intro:
    'Client work, coursework rebuilds, and tech I am learning, all drawn from ' +
    'the same data as the rest of the site through one small shell. Try it: nothing here is a screenshot.',
  terminalScript: ['help', 'about', 'topology nocap'],
};
