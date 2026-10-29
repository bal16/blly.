import { RiCloseLine, RiMenuLine } from '@remixicon/react';
import { Link } from '@tanstack/react-router';

import { cn } from '#/lib/utils';

import ThemeToggle from '../ThemeToggle';
import { Button } from '../ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';

import type { SectionId } from './use-active-section';

// Section anchors — mirror NAV_LINKS in NavLinks.tsx
const SHEET_LINKS = [
  { hash: 'work', label: 'Work' },
  { hash: 'about', label: 'About' },
  { hash: 'playground', label: 'Playground' },
  { hash: 'contact', label: 'Contact' },
] as const;

// Mobile-only fullscreen sheet per sitemap §2.1: nav links + theme toggle.
// The desktop nav hides this; the trigger area is 44px (size-11).
export default function MobileNav({ activeId }: { activeId: SectionId | null }) {
  return (
    <div className="sm:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon-lg"
              className="size-11 rounded-full"
              aria-label="Open menu"
              title="Open menu"
            />
          }
        >
          <RiMenuLine className="size-5" />
        </SheetTrigger>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="border-0 data-[side=right]:w-full data-[side=right]:border-l-0 motion-reduce:transition-none data-[side=right]:sm:max-w-full"
        >
          <div className="flex items-center justify-end border-b border-border/60 px-3 py-3">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetClose
              render={<Button variant="ghost" size="icon-lg" className="rounded-full" />}
            >
              <RiCloseLine className="size-5" />
              <span className="sr-only">Close menu</span>
            </SheetClose>
          </div>
          <nav aria-label="Mobile" className="flex flex-col px-4 pt-2">
            {SHEET_LINKS.map((link) => {
              const isActive = activeId === link.hash;
              return (
                <SheetClose
                  key={link.hash}
                  nativeButton={false}
                  render={
                    <Link
                      to="/"
                      hash={link.hash}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'rounded-2xl px-4 py-3 text-2xl font-semibold transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                        isActive
                          ? 'bg-accent text-foreground'
                          : 'text-foreground/70 hover:bg-accent hover:text-foreground',
                      )}
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              );
            })}
          </nav>
          {/* TODO: email & LinkedIn — sumber data: site.json (sitemap §3); GitHub sementara */}
          <div className="mt-auto flex items-center gap-1.5 border-t border-border/60 px-3 py-3">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon-lg"
              className="rounded-full"
              nativeButton={false}
              render={
                <a href="https://github.com/bal16" target="_blank" rel="noreferrer">
                  <span className="sr-only">Go to My GitHub</span>
                  <GitHubIcon />
                </a>
              }
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" width="32" height="32">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}
