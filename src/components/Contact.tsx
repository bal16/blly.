import {
  RiArrowRightUpLine,
  RiCheckLine,
  RiFileCopyLine,
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
} from '@remixicon/react';
import { m, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import Reveal from '#/components/Reveal';
import { site } from '#/data/site';

function ContactRow({
  href,
  label,
  detail,
  icon,
  external,
  delay,
  reduce,
}: {
  href: string;
  label: string;
  detail?: string;
  icon: React.ReactNode;
  external?: boolean;
  delay: number;
  reduce: boolean;
}) {
  const body = (
    <>
      <span aria-hidden="true" className="size-5 text-muted-foreground">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-base font-semibold text-foreground">{label}</span>
        {detail ? (
          <span className="truncate text-sm text-muted-foreground">{detail}</span>
        ) : null}
      </span>
      {external ? (
        <RiArrowRightUpLine
          aria-hidden="true"
          className="ml-auto size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
        />
      ) : null}
    </>
  );

  const cls =
    'group flex items-center gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground';

  return reduce ? (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={cls}
      >
        {body}
      </a>
    </li>
  ) : (
    <m.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
    >
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={cls}
      >
        {body}
      </a>
    </m.li>
  );
}

export default function Contact() {
  const { contact } = site;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be denied by permissions or an insecure host; the
      // mailto link still works either way.
    }
  };

  const detailOf = (url: string) => {
    try {
      const parsed = new URL(url);
      return `${parsed.host}${parsed.pathname}`;
    } catch {
      return undefined;
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        {/* minmax(0,1fr) here too: a truncated URL must never stretch the
            grid past a 390px viewport. The email sits full-width on row 2,
            ahead of the contact rows in mobile reading order. */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 sm:gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16 lg:gap-y-12">
          {/* Explicit row/column placement so the desktop order is fixed:
              heading first, then email, then the contact rows. */}
          <div className="order-1 flex min-w-0 flex-col items-start lg:order-none lg:col-start-1 lg:row-start-1">
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {'Contact'}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
                {'Hiring, collaborating, or just curious? My inbox is open.'}
              </p>
            </Reveal>
          </div>

          {contact.email ? (
            <Reveal
              delay={0.12}
              className="order-2 lg:order-none lg:col-span-2 lg:row-start-2"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <a
                  href={`mailto:${contact.email}`}
                  className="font-display text-2xl font-semibold tracking-tight break-all text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:text-4xl lg:text-5xl"
                >
                  {contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  {copied ? (
                    <RiCheckLine aria-hidden="true" className="size-4" />
                  ) : (
                    <RiFileCopyLine aria-hidden="true" className="size-4" />
                  )}
                </button>
                <span aria-live="polite" className="text-sm text-muted-foreground">
                  {copied ? 'Copied' : ''}
                </span>
              </div>
            </Reveal>
          ) : null}

          <div className="order-3 min-w-0 lg:order-none lg:col-start-2 lg:row-start-1">
            <ul className="flex flex-col gap-1">
              {contact.email ? (
                <ContactRow
                  href={`mailto:${contact.email}`}
                  label="Send an email"
                  icon={<RiMailLine className="size-5" />}
                  delay={0.12}
                  reduce={reduce}
                />
              ) : null}
              <ContactRow
                href={contact.github}
                label="GitHub"
                detail={detailOf(contact.github)}
                icon={<RiGithubFill className="size-5" />}
                external
                delay={0.18}
                reduce={reduce}
              />
              {contact.linkedin ? (
                <ContactRow
                  href={contact.linkedin}
                  label="LinkedIn"
                  detail={detailOf(contact.linkedin)}
                  icon={<RiLinkedinFill className="size-5" />}
                  external
                  delay={0.24}
                  reduce={reduce}
                />
              ) : null}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
