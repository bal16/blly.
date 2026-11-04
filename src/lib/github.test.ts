import { describe, expect, test } from 'bun:test';

import { summarizeGithubEvents } from '#/lib/github';

import type { GithubEvent } from '#/lib/github';

const pushEvent: GithubEvent = {
  type: 'PushEvent',
  repo: { name: 'bal16/portfolio' },
  created_at: '2026-11-04T10:00:00Z',
  payload: {
    commits: [
      {
        sha: 'abc123456789',
        message: 'Refine the footer activity signal',
      },
    ],
  },
};

describe('summarizeGithubEvents', () => {
  test('selects the latest public commit from push events', () => {
    const summary = summarizeGithubEvents([pushEvent]);

    expect(summary).toEqual({
      repository: 'bal16/portfolio',
      message: 'Refine the footer activity signal',
      sha: 'abc123456789',
      date: '2026-11-04T10:00:00Z',
      commitCount: 1,
    });
  });

  test('returns null when no public push contains commits', () => {
    expect(
      summarizeGithubEvents([
        {
          type: 'WatchEvent',
          repo: { name: 'bal16/portfolio' },
          created_at: pushEvent.created_at,
        },
        {
          type: 'PushEvent',
          repo: { name: 'bal16/empty' },
          created_at: pushEvent.created_at,
        },
      ]),
    ).toBeNull();
  });
});
