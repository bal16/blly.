import { RiGithubFill, RiLinkedinFill, RiMailLine } from '@remixicon/react';

import { site } from '#/data/site';

const currentYear = new Date().getFullYear();

// Footer: nama + tahun, catatan stack, dan ikon kontak dari #/data/site —
// email/LinkedIn dirender hanya bila field-nya terisi (data-driven).
export default function Footer() {
  const { contact } = site;

  return (
    <footer className="mt-20 w-full border-t border-border px-4 pt-10 pb-14 text-muted-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="m-0 text-sm">
          &copy; {currentYear} {'Ahmad Hamid Balya. All rights reserved.'}
        </p>
        <p className="m-0 text-sm">{'Built with TanStack Start'}</p>
      </div>
      <div className="mt-4 flex justify-center gap-1.5">
        {contact.email ? (
          <a
            href={`mailto:${contact.email}`}
            className="rounded-xl p-2 transition hover:bg-accent hover:text-foreground"
          >
            <span className="sr-only">Send an email</span>
            <RiMailLine aria-hidden="true" className="size-5" />
          </a>
        ) : null}
        <a
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl p-2 transition hover:bg-accent hover:text-foreground"
        >
          <span className="sr-only">Go to my GitHub</span>
          <RiGithubFill aria-hidden="true" className="size-5" />
        </a>
        {contact.linkedin ? (
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl p-2 transition hover:bg-accent hover:text-foreground"
          >
            <span className="sr-only">Go to my LinkedIn</span>
            <RiLinkedinFill aria-hidden="true" className="size-5" />
          </a>
        ) : null}
      </div>
    </footer>
  );
}
