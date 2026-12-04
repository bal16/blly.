# Ahmad Hamid Balya — Portfolio

[![Live Site](https://shieldcn.dev/badge/live-ahmadhamidbalya.vercel.app-green.svg?variant=secondary&size=sm&logo=lu:Globe&statusDot=true&animate=pulse)](https://ahmadhamidbalya.vercel.app)
[![GitHub Stars](https://shieldcn.dev/github/stars/bal16/blly%2E.svg?variant=secondary&size=sm)](https://github.com/bal16/blly.)
[![License: MIT](https://shieldcn.dev/github/license/bal16/blly%2E.svg?variant=secondary&size=sm)](./LICENSE)

Personal portfolio for Ahmad Hamid Balya, a software developer and Cloud & DevOps engineer. Built as a single scrolling page and live at [ahmadhamidbalya.vercel.app](https://ahmadhamidbalya.vercel.app).

![Hero section](./.github/assets/hero.png)

## Highlights

- **Pinned Work Accordion**: Scroll-driven project showcase with a frame-collapse entry transition.
- **Interactive Terminal**: In-browser shell (`help`, `about`, `projects`, `open`, `skills`, `contact`, `topology`, `theme`, `fastfetch`, `clear`) with fish-style autosuggestions and keyboard history.
- **View-Transition Theme Toggle**: Light, dark, and system modes with a clip-path ripple transition where supported.
- **CMS-Ready DAL**: `src/lib/content.ts` (`ContentSource` + `createContentRepository`) decouples static seed data from route loaders, UI sections, and terminal commands.

## Stack

![TanStack Start](https://shieldcn.dev/badge/framework-TanStack_Start-blue.svg?variant=secondary&size=sm&logo=tanstack)
![React 19](https://shieldcn.dev/badge/ui-React_19-blue.svg?variant=secondary&size=sm&logo=react)
![Tailwind CSS](https://shieldcn.dev/badge/styling-Tailwind_CSS-blue.svg?variant=secondary&size=sm&logo=tailwindcss)
![Base UI](https://shieldcn.dev/badge/primitives-Base_UI-grey.svg?variant=secondary&size=sm&logo=lu:Component)
![Motion](https://shieldcn.dev/badge/animation-Motion-yellow.svg?variant=secondary&size=sm&logo=framer)
![Simple Icons](https://shieldcn.dev/badge/icons-Simple_Icons-grey.svg?variant=secondary&size=sm&logo=simpleicons)

- **Framework**: TanStack Start + TanStack Router (Nitro SSR)
- **UI & Motion**: React 19, Tailwind CSS v4, `@base-ui/react`, Motion, `simple-icons`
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

### Local Infra _(Planned for CMS)_

`compose.yml` and `.env.example` are prepared for an upcoming self-hosted CMS backed by PostgreSQL (Drizzle ORM) and S3-compatible object storage (MinIO/Silo). They are **not required** to run the current static-backed site.

```bash
cp .env.example .env
docker compose up -d                  # infra only (Postgres + MinIO)
docker compose --profile apps up -d   # full stack including web container
```

## Content & Data Access Layer

Portfolio copy and structured data live in `src/data/` as pure, JSON-serializable seed modules, loaded via `getPortfolioContent()` in `src/routes/__root.tsx` and provided to components through `ContentProvider`:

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

The playground embeds an interactive shell backed by `createTerminalRegistry(content)` in `src/lib/terminal/`, reading from the same DAL data as the rest of the page. Command definitions live in `src/lib/terminal/commands/`.

![Playground terminal topology](./.github/assets/playground-topology.jpg)

## Project Layout

```text
src/
  routes/          root layout (loader + ContentProvider) and index route
  components/      page sections, header, terminal UI, and primitives
  data/            pure types, selectors, and static seed data
  lib/             content DAL, contact/GitHub helpers, and terminal engine
  styles.css       theme tokens, fonts, and utilities
scripts/           custom lint scripts
_docs/             design notes and specs
```

The original TanStack Start starter guide is kept in [tanstack-readme.md](./tanstack-readme.md).

## License

[MIT](./LICENSE)
