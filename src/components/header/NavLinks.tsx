import { Link } from '@tanstack/react-router';

import { cn } from '#/lib/utils';

import { activeVariants, type HeaderSkin, linkVariants } from './variants';

import type { SectionId } from './use-active-section';

const NAV_LINKS = [
  { hash: 'work', label: 'Work' },
  { hash: 'about', label: 'About' },
  { hash: 'playground', label: 'Playground' },
  { hash: 'contact', label: 'Contact' },
] as const;

export default function NavLinks({
  skin,
  activeId,
}: {
  skin: HeaderSkin;
  activeId: SectionId | null;
}) {
  const linkCls = linkVariants({ skin });
  const activeCls = activeVariants({ skin });

  return (
    <div className="hidden items-center gap-x-4 text-sm font-semibold sm:flex">
      {NAV_LINKS.map((link) => {
        const isActive = activeId === link.hash;
        return (
          <Link
            key={link.hash}
            to="/"
            hash={link.hash}
            className={cn(linkCls, isActive && activeCls)}
            aria-current={isActive ? 'true' : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
