import { cn } from '#/lib/utils';

import { activeVariants, type HeaderSkin, linkVariants } from './variants';

import type { SectionId } from './use-active-section';

const NAV_LINKS = [
  { hash: 'work', label: 'Work' },
  { hash: 'about', label: 'About' },
  { hash: 'playground', label: 'Playground' },
  { hash: 'contact', label: 'Contact' },
] as const;

// Single-page MVP: plain anchors, no router Link. "/#hash" is a fragment
// navigation on Home (CSS smooth scroll applies) and a trip home from
// other routes.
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
          <a
            key={link.hash}
            href={`/#${link.hash}`}
            className={cn(linkCls, isActive && activeCls)}
            aria-current={isActive ? 'true' : undefined}
          >
            {link.label}
          </a>
        );
      })}
    </div>
  );
}
