import { createServerFn } from '@tanstack/react-start';

import { channelsById, githubHandle } from '#/lib/contact';

export type GithubEvent = {
  type?: string;
  repo?: { name?: string };
  created_at?: string;
  payload?: {
    head?: string;
    ref?: string;
    commits?: Array<{
      sha?: string;
      message?: string;
    }>;
  };
};

export type GithubCommit = {
  repository: string;
  message: string;
  sha: string;
  date: string;
  url?: string;
};

export type GithubActivity = {
  username: string;
  profileUrl: string;
  latestCommit: GithubCommit | null;
  recentPushes: number;
};

const GITHUB_USERNAME = githubHandle;
const GITHUB_EVENTS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=30`;
const CACHE_TTL_MS = 5 * 60 * 1000;

let cachedActivity: { value: GithubActivity; expiresAt: number } | null = null;

export function summarizeGithubEvents(events: GithubEvent[]): GithubCommit | null {
  const pushEvents = events
    .filter(
      (event) =>
        event.type === 'PushEvent' &&
        event.repo?.name &&
        event.created_at &&
        event.payload?.commits?.length,
    )
    .sort((left, right) => (right.created_at ?? '').localeCompare(left.created_at ?? ''));

  const latest = pushEvents[0];
  const commits = latest?.payload?.commits;
  const repository = latest?.repo?.name;
  const date = latest?.created_at;
  const commit = commits?.at(-1);

  if (!repository || !date || !commit?.sha || !commit.message) {
    return null;
  }

  return {
    repository,
    message: commit.message.split('\n')[0] ?? commit.message,
    sha: commit.sha,
    date,
  };
}

function latestPushEvent(events: GithubEvent[]): GithubEvent | null {
  return (
    events
      .filter(
        (event) => event.type === 'PushEvent' && event.repo?.name && event.created_at,
      )
      .sort((left, right) =>
        (right.created_at ?? '').localeCompare(left.created_at ?? ''),
      )[0] ?? null
  );
}

async function fetchLatestCommit(event: GithubEvent): Promise<GithubCommit | null> {
  const repository = event.repo?.name;
  const sha = event.payload?.head;
  const date = event.created_at;
  if (!repository || !sha || !date) {
    return null;
  }

  try {
    const response = await fetch(
      `https://api.github.com/repos/${repository}/commits/${encodeURIComponent(sha)}`,
      { headers: { accept: 'application/vnd.github+json' } },
    );
    if (!response.ok) {
      return null;
    }

    const commit = (await response.json()) as {
      html_url?: string;
      commit?: { message?: string };
    };
    const message = commit.commit?.message;
    if (!message) {
      return null;
    }

    return {
      repository,
      message: message.split('\n')[0] ?? message,
      sha,
      date,
      url: commit.html_url,
    };
  } catch {
    return null;
  }
}

export const fetchGithubActivity = createServerFn({ method: 'GET' }).handler(
  async (): Promise<GithubActivity> => {
    if (cachedActivity && cachedActivity.expiresAt > Date.now()) {
      return cachedActivity.value;
    }

    const fallback: GithubActivity = {
      username: GITHUB_USERNAME,
      profileUrl: channelsById.github?.href ?? `https://github.com/${GITHUB_USERNAME}`,
      latestCommit: null,
      recentPushes: 0,
    };

    try {
      const response = await fetch(GITHUB_EVENTS_URL, {
        headers: {
          accept: 'application/vnd.github+json',
        },
      });

      if (!response.ok) {
        return fallback;
      }

      const events = (await response.json()) as GithubEvent[];
      const latestPush = latestPushEvent(events);
      const value = {
        ...fallback,
        latestCommit:
          (latestPush ? await fetchLatestCommit(latestPush) : null) ??
          summarizeGithubEvents(events),
        recentPushes: events.filter((event) => event.type === 'PushEvent').length,
      };
      cachedActivity = { value, expiresAt: Date.now() + CACHE_TTL_MS };
      return value;
    } catch {
      return fallback;
    }
  },
);
