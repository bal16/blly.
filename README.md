# Ahmad Hamid Balya — Portfolio

Personal portfolio for Ahmad Hamid Balya, a software developer and Cloud & DevOps engineer. Built as a single scrolling page with an animated hero, a pinned work accordion, an about spread with a skills ledger, a playground with an interactive terminal shell, and a contact section.

Live at [ahmadhamidbalya.vercel.app](https://ahmadhamidbalya.vercel.app).

## Stack

- **Framework**: TanStack Start + TanStack Router (Nitro SSR)
- **UI & Motion**: React 19, Tailwind CSS v4, `@base-ui/react`, Motion
- **Tooling**: Bun, Vite, TypeScript, `oxlint`, `oxfmt`

## Running locally

```bash
bun install
bun run dev        # http://localhost:3000
```

Other scripts:

```bash
bun test           # run unit tests (bun:test)
bun run check      # oxlint + oxfmt check + directive lint
bun run build      # production build (Nitro output)
bun run preview    # serve the built output
```

## Content & Data Access Layer

Portfolio copy and structured data live in `src/data/` as pure, JSON-serializable seed modules, accessed through the Data Access Layer in `src/lib/content.ts` (`ContentSource` + `createContentRepository`):

| File                | What it holds                                                                      |
| ------------------- | ---------------------------------------------------------------------------------- |
| `types.ts`          | Shared TypeScript models (`Project`, `Site`, `Skills`, ...)                        |
| `selectors.ts`      | Pure selectors (`getFeaturedProjects`, `getPlaygroundGroups`, `findProjectBySlug`) |
| `site.ts`           | Name, role, about copy, and contact links                                          |
| `certifications.ts` | Certification links and issuers                                                    |
| `projects.ts`       | Featured works and playground items                                                |
| `skills.ts`         | Skill groups and the "currently learning" list                                     |
| `playground.ts`     | Playground intro and scripted terminal replay commands                             |
| `sections.ts`       | Canonical section IDs and labels for nav and scroll-spy                            |

Project thumbnails go in `public/shots/`. A missing image falls back to a skeleton, so cards can ship before the screenshots do.

## Interactive Terminal

The playground embeds an interactive shell backed by the same `src/lib/content.ts` data. It supports `help`, `about`, `projects`, `open <project>`, `skills`, `contact`, `topology`, `theme` (with a view-transition ripple toggle), `fastfetch`, `clear`, and a polite refusal for `sudo`. Command definitions live in `src/lib/terminal/commands/`.

## Project Layout

```text
src/
  routes/          root layout and index route
  components/      page sections, header, terminal UI, and primitives
  data/            pure types, selectors, and static seed data
  lib/             content DAL, contact/GitHub helpers, and terminal engine
  styles.css       theme tokens, fonts, and utilities
scripts/           custom lint scripts
_docs/             design notes and specs
```

## License

[MIT](./LICENSE)
