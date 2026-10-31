import {
  RiCheckLine,
  RiFileCopyLine,
  RiGithubFill,
  RiLinkedinFill,
  RiMailLine,
} from '@remixicon/react';
import { useEffect, useRef, useState } from 'react';

import { site } from '#/data/site';

// Tautan pendamping: chip border + ikon remixicon. Email/LinkedIn dirender
// hanya bila field-nya terisi di #/data/site (pola data-driven — tanpa dead
// link).
export default function Contact() {
  const { contact } = site;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // Bersihkan timer feedback copy saat unmount.
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard bisa ditolak (izin/host) — mailto tetap berfungsi.
    }
  };

  return (
    // id="contact": target anchor navbar + tombol "Let's Connect"; scroll-mt
    // mengimbangi island navbar.
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {'Contact'}
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          {'Hiring, collaborating, or just curious? My inbox is open.'}
        </p>

        {contact.email ? (
          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href={`mailto:${contact.email}`}
              className="font-display text-2xl font-semibold tracking-tight text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:text-4xl"
            >
              {contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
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
        ) : null}

        <ul className="mt-8 flex flex-wrap gap-3">
          {contact.email ? (
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <RiMailLine aria-hidden="true" className="size-4" />
                {'Send an email'}
              </a>
            </li>
          ) : null}
          <li>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <RiGithubFill aria-hidden="true" className="size-4" />
              {'GitHub'}
            </a>
          </li>
          {contact.linkedin ? (
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <RiLinkedinFill aria-hidden="true" className="size-4" />
                {'LinkedIn'}
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
