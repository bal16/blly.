import { RiGithubFill } from '@remixicon/react';

import { cn } from '#/lib/utils';

import ThemeToggle from '../ThemeToggle';
import { Button } from '../ui/button';
import { ctaVariants, type HeaderSkin } from './variants';

export default function HeaderActions({ skin }: { skin: HeaderSkin }) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <Button
        variant="ghost"
        size="icon-lg"
        className="rounded-full"
        nativeButton={false}
        render={
          <a href="https://github.com/bal16" target="_blank" rel="noreferrer">
            <span className="sr-only">Go to My GitHub</span>
            <RiGithubFill aria-hidden="true" className="size-5" />
          </a>
        }
      />

      <div className="hidden sm:flex">
        <ThemeToggle />
      </div>
      {/* Anchor ke #contact — sebelumnya tombol mati tanpa href. */}
      <Button
        className={cn(ctaVariants({ skin }), 'hidden sm:inline-flex')}
        nativeButton={false}
        render={<a href="#contact">Let's Connect</a>}
      />
    </div>
  );
}
