# Ahmad Hamid Balya — portfolio

Personal site for Ahmad Hamid Balya, a software developer and Cloud & DevOps engineer. It is a single scrolling page: an animated hero, a pinned work accordion, an about spread with the skills ledger, a playground with an interactive shell, and a contact section.

Built with TanStack Start and Router, React 19, Vite, Tailwind CSS v4, and Motion. The theme toggle supports light, dark, and system, and switches with a view-transition ripple where the browser allows it.

## Running it

```bash
bun install
bun run dev        # http://localhost:3000
```

Other scripts:

```bash
bun run check      # oxlint + oxfmt check
bun run build      # production build (Nitro output)
bun run preview    # serve the built output
```

## Where the content lives

All copy is in `src/data`, not in the components:

| File            | What it holds                                             |
| --------------- | --------------------------------------------------------- |
| `site.ts`       | Name, role, about copy, certifications, contact links     |
| `projects.ts`   | Selected work cards: summary, role, tags, repo link, shot |
| `skills.ts`     | Skill groups and the "currently learning" list            |
| `playground.ts` | Experiment groups, intro, and the shell's preview lines   |

Project shots go in `public/shots/`. A missing image falls back to a skeleton, so cards can ship before the screenshots do.

## The terminal

The playground embeds a small shell that reads the same data as the page. It answers `help`, `about`, `projects`, `open <project>`, `skills`, `contact`, `topology`, `theme`, `fastfetch`, `clear`, and a polite refusal for `sudo`. Adding a command means adding a definition in `src/components/terminal/commands`.

## Layout

```
src/
  routes/          index page and root layout
  components/      page sections, header, terminal, ui primitives
  data/            site content (see above)
  lib/             small shared helpers
  styles.css       theme tokens, fonts, and utilities
_docs/             design notes and specs (an Obsidian vault)
```

The original TanStack Start starter guide is kept in [tanstack-readme.md](./tanstack-readme.md).
