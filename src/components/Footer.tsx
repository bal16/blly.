import {
  RiArrowRightUpLine,
  RiGitCommitLine,
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
} from '@remixicon/react';

import { site } from '#/data/site';

import type { GithubActivity } from '#/lib/github';

const currentYear = new Date().getFullYear();

export default function Footer({ githubActivity }: { githubActivity: GithubActivity }) {
  const { contact } = site;
  const commit = githubActivity.latestCommit;

  return (
    <footer className="mt-20 w-full bg-foreground px-6 py-12 text-background sm:px-10 sm:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-8 border-b border-background/20 pb-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-background/60 uppercase">
              {'GitHub activity'}
            </p>
            <div className="mt-4 flex items-start gap-3">
              <RiGitCommitLine aria-hidden="true" className="mt-1 size-5 shrink-0" />
              <div className="min-w-0">
                {commit ? (
                  <>
                    <p className="text-lg font-medium break-words">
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
                      {commit.repository} · {commit.date.slice(0, 10)} ·{' '}
                      {commit.commitCount}{' '}
                      {commit.commitCount === 1 ? 'commit' : 'commits'}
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
            {contact.email ? (
              <a
                href={`mailto:${contact.email}`}
                className="rounded-xl p-2 transition hover:bg-background/10 hover:text-background"
              >
                <span className="sr-only">Send an email</span>
                <RiMailLine aria-hidden="true" className="size-5" />
              </a>
            ) : null}
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl p-2 transition hover:bg-background/10 hover:text-background"
            >
              <span className="sr-only">Go to my GitHub</span>
              <RiGithubFill aria-hidden="true" className="size-5" />
            </a>
            {contact.linkedin ? (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl p-2 transition hover:bg-background/10 hover:text-background"
              >
                <span className="sr-only">Go to my LinkedIn</span>
                <RiLinkedinFill aria-hidden="true" className="size-5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
