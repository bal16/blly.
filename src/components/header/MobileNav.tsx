import {
  RiCloseLine,
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
  RiMenuLine,
} from '@remixicon/react';

import { site } from '#/data/site';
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
  const { contact } = site;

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
                    <a
                      href={`#${link.hash}`}
                      aria-label={link.label}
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
          {/* Kontak di dasar sheet — data-driven dari #/data/site: email/
              LinkedIn hanya muncul bila field-nya terisi (tanpa dead link). */}
          <div className="mt-auto flex items-center gap-1.5 border-t border-border/60 px-3 py-3">
            <ThemeToggle />
            {contact.email ? (
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full"
                nativeButton={false}
                render={
                  <a href={`mailto:${contact.email}`}>
                    <span className="sr-only">Send an email</span>
                    <RiMailLine aria-hidden="true" className="size-5" />
                  </a>
                }
              />
            ) : null}
            <Button
              variant="ghost"
              size="icon-lg"
              className="rounded-full"
              nativeButton={false}
              render={
                <a href={contact.github} target="_blank" rel="noreferrer">
                  <span className="sr-only">Go to My GitHub</span>
                  <RiGithubFill aria-hidden="true" className="size-5" />
                </a>
              }
            />
            {contact.linkedin ? (
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full"
                nativeButton={false}
                render={
                  <a href={contact.linkedin} target="_blank" rel="noreferrer">
                    <span className="sr-only">Go to my LinkedIn</span>
                    <RiLinkedinFill aria-hidden="true" className="size-5" />
                  </a>
                }
              />
            ) : null}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
