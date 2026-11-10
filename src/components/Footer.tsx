import {
  RiArrowRightUpLine,
  RiGitCommitLine,
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
} from '@remixicon/react';

import { type ContactChannelId, contactChannels } from '#/lib/contact';

import type { GithubActivity } from '#/lib/github';
import type { ReactNode } from 'react';

const currentYear = new Date().getFullYear();

const CHANNEL_ICONS: Record<ContactChannelId, ReactNode> = {
  email: <RiMailLine aria-hidden="true" className="size-5" />,
  github: <RiGithubFill aria-hidden="true" className="size-5" />,
  linkedin: <RiLinkedinFill aria-hidden="true" className="size-5" />,
};

const SR_LABELS: Record<ContactChannelId, string> = {
  email: 'Send an email',
  github: 'Go to my GitHub',
  linkedin: 'Go to my LinkedIn',
};

export default function Footer({ githubActivity }: { githubActivity: GithubActivity }) {
  const commit = githubActivity.latestCommit;

  return (
    <footer className="mt-20 w-full bg-foreground px-6 py-12 text-background sm:px-10 sm:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-8 pb-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="text-sm text-background/60">{'Latest public commit.'}</p>
            <div className="mt-4 flex items-start gap-3">
              <RiGitCommitLine aria-hidden="true" className="mt-1 size-5 shrink-0" />
              <div className="min-w-0">
                {commit ? (
                  <>
                    <p className="text-lg font-medium wrap-break-word">
                      {commit.url ? (
                        <a
                          href={commit.url}
                          target="_blank"
                          rel="noreferrer"
                          className="underline-offset-4 hover:underline"
                        >
                          {commit.message}
                        </a>
                      ) : (
                        commit.message
                      )}
                    </p>
                    <p className="mt-1 text-sm text-background/60">
                      {commit.repository} · {commit.date.slice(0, 10)} · latest commit
                    </p>
                  </>
                ) : (
                  <p className="text-lg font-medium">{'Public activity is resting.'}</p>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="text-sm text-background/60">
              {githubActivity.recentPushes > 0
                ? `${githubActivity.recentPushes} recent public pushes`
                : 'No recent public pushes'}
            </p>
            <a
              href={githubActivity.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
            >
              <RiGithubFill aria-hidden="true" className="size-4" />
              {`github.com/${githubActivity.username}`}
              <RiArrowRightUpLine aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="m-0 text-sm">
              &copy; {currentYear} {'Ahmad Hamid Balya. All rights reserved.'}
            </p>
            <p className="mt-1 text-sm text-background/60">
              {'Built with TanStack Start'}
            </p>
          </div>
          <div className="flex gap-1.5">
            {contactChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noreferrer' : undefined}
                className="rounded-xl p-2 transition hover:bg-background/10 hover:text-background"
              >
                <span className="sr-only">{SR_LABELS[channel.id]}</span>
                {CHANNEL_ICONS[channel.id]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
