import { RiGithubFill } from '@remixicon/react';

import { channelsById } from '#/lib/contact';
import { cn } from '#/lib/utils';

import ThemeToggle from '../ThemeToggle';
import { Button } from '../ui/button';
import { ctaVariants, type HeaderSkin } from './variants';

export default function HeaderActions({ skin }: { skin: HeaderSkin }) {
  const github = channelsById.github;

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {github ? (
        <Button
          variant="ghost"
          size="icon-lg"
          className="rounded-full"
          nativeButton={false}
          render={
            <a href={github.href} target="_blank" rel="noreferrer">
              <span className="sr-only">Go to My GitHub</span>
              <RiGithubFill aria-hidden="true" className="size-5" />
            </a>
          }
        />
      ) : null}

      <div className="hidden sm:flex">
        <ThemeToggle />
      </div>
      <Button
        className={cn(ctaVariants({ skin }), 'hidden md:inline-flex')}
        nativeButton={false}
        render={<a href="#contact">Let's Connect</a>}
      />
    </div>
  );
}
