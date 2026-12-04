import { buildContactChannels } from '#/lib/contact';

import { TOPOLOGY_ALIASES, TOPOLOGY_DIAGRAMS } from '../topologyDiagram';
import { err, text } from './helpers';

import type { PortfolioContent, Project } from '#/lib/content';
import type {
  CommandContext,
  CommandDefinition,
  LinkItem,
  LinkOutput,
  TerminalOutput,
} from '../types';

// Slugs come from the title: lowercase, every run of non-alphanumerics becomes
// one dash (NoCap.AI -> nocap-ai). Input is normalized the same way, so a
// visitor may type the title's punctuation.
function slugFor(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const OPEN_SCOPES = ['work', 'playground', 'profile', 'cert'] as const;
type OpenScope = (typeof OPEN_SCOPES)[number];

function openLink(ctx: CommandContext, label: string, href: string): LinkOutput {
  ctx.openUrl(href);
  return {
    type: 'link',
    label,
    href,
  };
}

function openProjectLinks(ctx: CommandContext, project: Project): TerminalOutput[] {
  if (project.demoHref && project.href) {
    ctx.openUrl(project.demoHref);
    return [
      {
        type: 'link',
        label: `Open ${project.title} (Live demo) →`,
        href: project.demoHref,
      },
      {
        type: 'link',
        label: `Open ${project.title} (Source) →`,
        href: project.href,
      },
    ];
  }
  const primaryHref = project.demoHref ?? project.href;
  return primaryHref
    ? [openLink(ctx, `Open ${project.title} →`, primaryHref)]
    : [text(`${project.title} — repo not public yet.`, 'muted')];
}

export function createPortfolioCommands(content: PortfolioContent): CommandDefinition[] {
  const { certifications, featuredProjects, playgroundProjects, site, skills } = content;
  const channels = buildContactChannels(site.contact);
  const projectSlugs = featuredProjects.map((project) => project.slug);
  const playgroundSlugs = playgroundProjects.map((item) => item.slug);
  const profileLinks: LinkItem[] = channels.map(({ label, href }) => ({
    label,
    href,
  }));
  const certificationLinks = certifications.map((certification) => ({
    ...certification,
    slug:
      certification.label === 'Google Cloud Skills Boost'
        ? 'gcsb'
        : slugFor(certification.label),
  }));

  function openTargets(scope: OpenScope): string[] {
    switch (scope) {
      case 'work':
        return projectSlugs;
      case 'playground':
        return playgroundSlugs;
      case 'profile':
        return profileLinks.map((item) => slugFor(item.label));
      case 'cert':
        return certificationLinks.map((item) => item.slug);
    }
  }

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
      const rows: [string, string][] = featuredProjects.map((p) => [
        p.title,
        p.summary.length > 60 ? `${p.summary.slice(0, 57)}…` : p.summary,
      ]);
      const hint = text(
        'Use `open work <slug>` to open one, `topology <slug>` to draw its infra',
        'muted',
      );
      return [{ type: 'table', rows }, hint];
    },
  };

  const openCommand: CommandDefinition = {
    name: 'open',
    description: 'Open a work, playground, profile, or certification link',
    usage: 'open <scope> <target>',
    effects: true,
    execute: (args, ctx) => {
      const scope = args[0]?.toLowerCase() as OpenScope | undefined;
      const target = args[1] ? slugFor(args[1]) : '';

      if (!scope || !target) {
        return err('Usage: open <work|playground|profile|cert> <target>');
      }

      if (!OPEN_SCOPES.includes(scope)) {
        return err(`Unknown scope "${scope}". Available: ${OPEN_SCOPES.join(', ')}`);
      }

      if (scope === 'work' || scope === 'playground') {
        const list = scope === 'work' ? featuredProjects : playgroundProjects;
        const project = list.find(
          (p) => p.slug === target || slugFor(p.title) === target,
        );
        if (project) {
          return openProjectLinks(ctx, project);
        }
      }

      if (scope === 'profile') {
        const profile = profileLinks.find((item) => slugFor(item.label) === target);
        if (profile) {
          return openLink(ctx, `Open ${profile.label} →`, profile.href);
        }
      }

      if (scope === 'cert') {
        const certification = certificationLinks.find((item) => item.slug === target);
        if (certification) {
          return openLink(ctx, `Open ${certification.label} →`, certification.href);
        }
      }

      const available = openTargets(scope).join(', ');
      return err(`Target "${target}" not found. Available: ${available}`);
    },
    complete: (sub) => {
      const trimmed = sub.trimStart();
      const parts = trimmed.split(/\s+/).filter(Boolean);

      // Both arguments are in place (`open work nocap-ai `): nothing left to
      // complete. A trailing space means a third, empty token.
      if (parts.length > 2 || (parts.length === 2 && /\s$/.test(trimmed))) {
        return [];
      }

      const [scope = '', target = ''] = parts;
      if (!trimmed.includes(' ')) {
        return OPEN_SCOPES.filter((item) => item.startsWith(scope)).map((item) => item);
      }
      if (!OPEN_SCOPES.includes(scope as OpenScope)) {
        return [];
      }
      return openTargets(scope as OpenScope)
        .filter((item) => item.startsWith(target))
        .map((item) => `${scope} ${item}`);
    },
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
      if (channels.length === 0) {
        return text('No contact info configured yet.', 'muted');
      }

      return {
        type: 'links',
        items: channels.map(({ label, href }) => ({ label, href })),
      };
    },
  };

  const topologyCommand: CommandDefinition = {
    name: 'topology',
    description: 'Architecture diagram',
    usage: 'topology [project]',
    execute: (args) => {
      const [rawTarget = ''] = args.map((arg) => arg.toLowerCase());
      const target = TOPOLOGY_ALIASES[rawTarget] ?? rawTarget;
      const available = Object.keys(TOPOLOGY_DIAGRAMS).join(', ');

      if (!target) {
        return [text(`Try: topology <${available}>`, 'muted')];
      }

      const diagram = TOPOLOGY_DIAGRAMS[target];
      if (!diagram) {
        return err(`No diagram for "${target}". Available: ${available}`);
      }

      return text(diagram.desktop, 'default', true, diagram.mobile);
    },
    complete: (sub) =>
      Object.keys(TOPOLOGY_DIAGRAMS).filter((option) => option.startsWith(sub)),
  };

  return [
    aboutCommand,
    projectsCommand,
    openCommand,
    skillsCommand,
    contactCommand,
    topologyCommand,
  ];
}
