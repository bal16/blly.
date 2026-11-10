import {
  RiCloseLine,
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
  RiMenuLine,
} from '@remixicon/react';

import { type SectionId, sections } from '#/data/sections';
import { type ContactChannelId, contactChannels } from '#/lib/contact';
import { cn } from '#/lib/utils';

import ThemeToggle from '../ThemeToggle';
import { Button } from '../ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';

import type { ReactNode } from 'react';

const CHANNEL_ICONS: Record<ContactChannelId, ReactNode> = {
  email: <RiMailLine aria-hidden="true" className="size-5" />,
  github: <RiGithubFill aria-hidden="true" className="size-5" />,
  linkedin: <RiLinkedinFill aria-hidden="true" className="size-5" />,
};

const SR_LABELS: Record<ContactChannelId, string> = {
  email: 'Send an email',
  github: 'Go to My GitHub',
  linkedin: 'Go to my LinkedIn',
};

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
          <div className="flex items-center justify-end px-3 py-3">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetClose
              render={<Button variant="ghost" size="icon-lg" className="rounded-full" />}
            >
              <RiCloseLine className="size-5" />
              <span className="sr-only">Close menu</span>
            </SheetClose>
          </div>
          <nav aria-label="Mobile" className="flex flex-col px-4 pt-2">
            {sections.map(({ id, label }) => {
              const isActive = activeId === id;
              return (
                <SheetClose
                  key={id}
                  nativeButton={false}
                  render={
                    <a
                      href={`#${id}`}
                      aria-label={label}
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
                  {label}
                </SheetClose>
              );
            })}
          </nav>
          <div className="mt-auto flex items-center gap-1.5 border-t border-border/60 px-3 py-3">
            <ThemeToggle />
            {contactChannels.map((channel) => (
              <Button
                key={channel.id}
                variant="ghost"
                size="icon-lg"
                className="rounded-full"
                nativeButton={false}
                render={
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noreferrer' : undefined}
                  >
                    <span className="sr-only">{SR_LABELS[channel.id]}</span>
                    {CHANNEL_ICONS[channel.id]}
                  </a>
                }
              />
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
