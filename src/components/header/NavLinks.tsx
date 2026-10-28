import { Link } from '@tanstack/react-router';

import { cn } from '#/lib/utils';

import { activeVariants, type HeaderSkin, linkVariants } from './variants';

const NAV_LINKS = [
  { hash: 'work', label: 'Work' },
  { hash: 'about', label: 'About' },
  { hash: 'playground', label: 'Playground' },
  { hash: 'contact', label: 'Contact' },
] as const;

export default function NavLinks({ skin }: { skin: HeaderSkin }) {
  const linkCls = linkVariants({ skin });
  const activeCls = activeVariants({ skin });

  return (
    <div className="hidden items-center gap-x-4 text-sm font-semibold sm:flex">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.hash}
          to="/"
          hash={link.hash}
          className={linkCls}
          activeOptions={{ includeHash: true }}
          activeProps={{ className: cn(linkCls, activeCls) }}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
