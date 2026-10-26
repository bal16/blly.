import { Link } from '@tanstack/react-router';

import { cn } from '#/lib/utils';

import { activeVariants, type HeaderSkin, linkVariants } from './variants';

const NAV_LINKS = [
  { to: '/', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/about', label: 'Playground' },
] as const;

export default function NavLinks({ skin }: { skin: HeaderSkin }) {
  const linkCls = linkVariants({ skin });
  const activeCls = activeVariants({ skin });

  return (
    <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-sm font-semibold sm:order-0 sm:w-auto sm:flex-nowrap sm:pb-0">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          to={link.to}
          className={linkCls}
          activeProps={{ className: cn(linkCls, activeCls) }}
        >
          {link.label}
        </Link>
      ))}
      <a href="/#contact" className={linkCls}>
        Contact
      </a>
    </div>
  );
}
