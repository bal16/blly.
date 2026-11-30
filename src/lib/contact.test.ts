import { describe, expect, test } from 'bun:test';

import {
  buildContactChannels,
  contactChannels,
  extractGithubHandle,
  formatWebDisplay,
  githubHandle,
} from '#/lib/contact';
import { staticContent } from '#/lib/content';

const { site } = staticContent;

describe('contact channels', () => {
  test('derives default channels in canonical order: Email -> GitHub -> LinkedIn', () => {
    const ids = contactChannels.map((c) => c.id);
    expect(ids).toEqual(['email', 'github', 'linkedin']);

    const [email, github, linkedin] = contactChannels;
    expect(email?.label).toBe('Email');
    expect(email?.href).toBe(`mailto:${site.contact.email}`);

    expect(github?.label).toBe('GitHub');
    expect(github?.href).toBe(site.contact.github);

    expect(linkedin?.label).toBe('LinkedIn');
    expect(linkedin?.href).toBe(site.contact.linkedin!);
  });

  test('omits missing or empty fields cleanly', () => {
    const partial = buildContactChannels({
      github: 'https://github.com/someone',
      email: '',
      linkedin: undefined,
    });

    expect(partial.map((c) => c.id)).toEqual(['github']);
    expect(partial[0]?.href).toBe('https://github.com/someone');
  });

  test('extracts githubHandle reliably including trailing slashes', () => {
    expect(extractGithubHandle('https://github.com/bal16')).toBe('bal16');
    expect(extractGithubHandle('https://github.com/bal16/')).toBe('bal16');
    expect(extractGithubHandle('')).toBe('portfolio');
    expect(extractGithubHandle('', 'custom')).toBe('custom');
    expect(githubHandle).toBe('bal16');
  });

  test('formats web URLs for display without trailing slash and keeps host/path', () => {
    expect(formatWebDisplay('https://github.com/bal16')).toBe('github.com/bal16');
    expect(formatWebDisplay('https://github.com/bal16/')).toBe('github.com/bal16');
    expect(formatWebDisplay('https://linkedin.com/in/balya')).toBe(
      'linkedin.com/in/balya',
    );
  });

  test('assigns external flag: false for mailto, true for web links', () => {
    const [email, github, linkedin] = contactChannels;
    expect(email?.external).toBe(false);
    expect(github?.external).toBe(true);
    expect(linkedin?.external).toBe(true);
  });
});
