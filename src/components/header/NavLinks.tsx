import { type SectionId, sections } from '#/data/sections';
import { cn } from '#/lib/utils';

import { activeVariants, type HeaderSkin, linkVariants } from './variants';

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
      {sections.map(({ id, label }) => {
        const isActive = activeId === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            className={cn(linkCls, isActive && activeCls)}
            aria-current={isActive ? 'true' : undefined}
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}
