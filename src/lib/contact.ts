import { type Site, staticContent } from '#/lib/content';

const { site } = staticContent;

export type ContactChannelId = 'email' | 'github' | 'linkedin';

export type ContactChannel = {
  readonly id: ContactChannelId;
  readonly label: string;
  readonly href: string;
  readonly display: string;
  readonly external: boolean;
};

/**
 * Extracts the user/org handle from a GitHub profile URL.
 * Handles trailing slashes, full URLs, and raw paths.
 */
export function extractGithubHandle(url: string, fallback = 'portfolio'): string {
  if (!url) return fallback;
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean).pop();
    return segment ?? fallback;
  } catch {
    const segment = url.split('/').filter(Boolean).pop();
    return segment ?? fallback;
  }
}

/**
 * Formats a web URL for display (host + pathname, stripped of trailing slashes).
 */
export function formatWebDisplay(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/+$/, '');
    return `${parsed.host}${path}`;
  } catch {
    return url;
  }
}

/**
 * Derives the canonical ordered list of contact channels from contact configuration.
 * Order: Email -> GitHub -> LinkedIn.
 * Missing/empty fields are omitted.
 */
export function buildContactChannels(
  contact: Site['contact'],
): readonly ContactChannel[] {
  const channels: ContactChannel[] = [];

  if (contact.email?.trim()) {
    channels.push({
      id: 'email',
      label: 'Email',
      href: `mailto:${contact.email.trim()}`,
      display: contact.email.trim(),
      external: false,
    });
  }

  if (contact.github?.trim()) {
    channels.push({
      id: 'github',
      label: 'GitHub',
      href: contact.github.trim(),
      display: formatWebDisplay(contact.github.trim()),
      external: true,
    });
  }

  if (contact.linkedin?.trim()) {
    channels.push({
      id: 'linkedin',
      label: 'LinkedIn',
      href: contact.linkedin.trim(),
      display: formatWebDisplay(contact.linkedin.trim()),
      external: true,
    });
  }

  return channels;
}

export const contactChannels = buildContactChannels(site.contact);

export const channelsById = Object.fromEntries(
  contactChannels.map((channel) => [channel.id, channel]),
) as Partial<Record<ContactChannelId, ContactChannel>>;

export const githubHandle = extractGithubHandle(site.contact.github);
