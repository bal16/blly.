import { projects } from '#/data/projects';
import { site } from '#/data/site';
import { skills } from '#/data/skills';

import { NOCAP_TOPOLOGY_DIAGRAM } from '../topologyDiagram';
import { err, text } from './helpers';

import type { CommandDefinition, LinkItem, TerminalOutput } from '../types';

// Slugs come from the title: lowercase, every run of non-alphanumerics becomes
// one dash (NoCap.AI -> nocap-ai). Input is normalized the same way, so a
// visitor may type the title's punctuation.
function slugFor(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const PROJECT_SLUGS = projects.map((project) => slugFor(project.title));

const aboutCommand: CommandDefinition = {
  name: 'about',
  description: 'Who I am',
  execute: () => {
    const lines: string[] = [`${site.name}`, site.role, '', site.about.lead];
    if (site.about.currently) {
      lines.push('', site.about.currently);
    }
    return text(lines);
  },
};

const projectsCommand: CommandDefinition = {
  name: 'projects',
  description: 'List my projects',
  execute: () => {
    const rows: [string, string][] = projects.map((p) => [
      p.title,
      p.summary.length > 60 ? `${p.summary.slice(0, 57)}…` : p.summary,
    ]);
    const hint = text(
      'Use `open <slug>` to open a project (e.g. open nocap-ai)',
      'muted',
    );
    return [{ type: 'table', rows }, hint];
  },
};

const openCommand: CommandDefinition = {
  name: 'open',
  description: 'Open a project link',
  usage: 'open <slug>',
  execute: (args) => {
    if (!args[0]) {
      return err('Usage: open <slug>  (e.g. open nocap-ai)');
    }

    const slug = slugFor(args[0]);
    const project = projects[PROJECT_SLUGS.indexOf(slug)];

    if (!project) {
      const available = PROJECT_SLUGS.join(', ');
      return err(`Project "${slug}" not found. Available: ${available}`);
    }

    if (!project.href) {
      return text(`${project.title} — repo not public yet.`, 'muted');
    }

    return { type: 'link', label: `Open ${project.title} →`, href: project.href };
  },
  complete: (sub) => PROJECT_SLUGS.filter((s) => s.startsWith(sub)),
};

const skillsCommand: CommandDefinition = {
  name: 'skills',
  description: 'What I work with',
  execute: () => {
    const outputs: TerminalOutput[] = [];

    for (const group of skills.groups) {
      if (group.items.length === 0) {
        continue;
      }
      outputs.push(text(`${group.label}:`, 'muted'));
      outputs.push(text(group.items.join('  ·  ')));
      outputs.push(text(''));
    }

    if (skills.currently && skills.currently.length > 0) {
      outputs.push(text('Currently learning:', 'muted'));
      outputs.push(text(skills.currently.join('  ·  '), 'success'));
    }

    return outputs;
  },
};

const contactCommand: CommandDefinition = {
  name: 'contact',
  description: 'How to reach me',
  execute: () => {
    const items: LinkItem[] = [];

    if (site.contact.github) {
      items.push({ label: 'GitHub', href: site.contact.github });
    }
    if (site.contact.email) {
      items.push({ label: 'Email', href: `mailto:${site.contact.email}` });
    }
    if (site.contact.linkedin) {
      items.push({ label: 'LinkedIn', href: site.contact.linkedin });
    }

    if (items.length === 0) {
      return text('No contact info configured yet.', 'muted');
    }

    return { type: 'links', items };
  },
};

const topologyCommand: CommandDefinition = {
  name: 'topology',
  description: 'Architecture diagram',
  usage: 'topology [nocap]',
  execute: (args) => {
    const nocap = args.includes('nocap');

    if (!nocap) {
      return [
        text('Try: topology nocap', 'muted'),
        text('(Shows the NoCap.AI architecture diagram)'),
      ];
    }

    return text(NOCAP_TOPOLOGY_DIAGRAM, 'default', true);
  },
  complete: (sub) => ['nocap'].filter((s) => s.startsWith(sub)),
};

export const portfolioCommands: CommandDefinition[] = [
  aboutCommand,
  projectsCommand,
  openCommand,
  skillsCommand,
  contactCommand,
  topologyCommand,
];
