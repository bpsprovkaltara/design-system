![version](https://img.shields.io/badge/versi-4.8.1-blue) ![license](https://img.shields.io/badge/lisensi-UNLICENSED-lightgrey) ![node](https://img.shields.io/badge/node-%3E%3D20-green)

# BPS Kaltara Design System

The internal design system of BPS Provinsi Kalimantan Utara. It is built on React 19,
TypeScript, Tailwind CSS 4, and shadcn/ui (`new-york` style). A single source tree
serves two modes:

- **Library** — the private package `@bpsprovkaltara/design-system` for BPS
  internal applications.
- **Showcase** — a Vite-based React SPA that serves as interactive documentation,
  published at [design.kaltarastats.id](https://design.kaltarastats.id).

Its visual theme is **"Civic Editorial × Data-First Swiss"** — navy as the
primary color (`#1e3a5f`), amber as the accent (`#f59e0b`), Fraunces for display,
and IBM Plex Sans and Mono for text and code.

This repo is **not a Next.js app**. The `'use client'` directive in certain modules
only keeps the package compatible with React Server Components consumers; `vite.lib.config.ts`
uses `preserveModules` so that the directive is retained in the subpath output.

Migrating from v3: see [docs/upgrading.md](./docs/upgrading.md).

---

## Features

- A catalog of UI components based on shadcn/ui and Radix, plus BPS-specific
  composites (`KpiCard`, `StatusBadge`, and others).
- A three-layer token system: primitive → semantic → shadcn compatibility aliases.
- Light and dark mode support across all components.
- Per-component, pattern, and hook subpath exports, so consumers can
  take only what they need.
- Two separate CSS contracts: an all-in-one `styles.css` for non-Tailwind consumers,
  and `tokens.css` without preflight for Tailwind 4 consumers.
- An interactive showcase with live examples and copy-ready code blocks.

## Technology

Resolved versions come from the runtime document of `bun.lock`; the manifest defines the API, scripts, and package manager.

| Area | Choice |
|---|---|
| UI runtime | React 19.2.6 |
| Language | TypeScript 6.0.3 |
| Build | Vite 8.0.11 |
| Styling | Tailwind CSS 4, CSS-first |
| Base components | shadcn/ui `new-york` style + Radix UI |
| Showcase routing | React Router 7 |
| Forms | react-hook-form + zod (optional peer) |
| Command palette | cmdk |
| Dates | react-day-picker + date-fns |
| Icons | lucide-react |
| Testing | Vitest 4.1.5 + Testing Library + jsdom |
| Package manager | Bun 1.4.5 |
| Node.js | 24 for repo tooling (`.node-version`); package/registry consumers ≥20 |

## Quick start

Prerequisites for developing the showcase: Node 24 (`.node-version`), Bun 1.4.5, and access to the dependency registry if needed.

```bash
bun install
bun run dev
```

The Vite showcase is available at http://localhost:5173. Full setup and all scripts: [development](docs/development.md).

### For consumers

#### Choose a version

Two release tracks are maintained in parallel (details in [DESIGN.md](./DESIGN.md)):

| Version | dist-tag | For applications | Branch |
|---|---|---|---|
| v4 (latest) | `latest` / `@^4` | Tailwind 4 + React 19 | `main` |
| v3 (LTS) | `legacy` / `@^3` | Tailwind 3 + React 18 | `v3` |

#### Install

The package is published to **GitHub Packages** (a private registry), not the public npm registry.
Add an `.npmrc` to the consumer application:

```
@bpsprovkaltara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```bash
pnpm add @bpsprovkaltara/design-system@latest   # v4
# atau: pnpm add @bpsprovkaltara/design-system@legacy   # v3
```

Next.js consumers **must** provide `asChild` / `renderLink` on the navigation
components (`RowDetailLink`, `LinkButton`, `FilterChips`, `SectionTabs`,
`TablePagination`, `AppShell`) — see [docs/consumer-chrome.md](./docs/consumer-chrome.md).

Peer dependencies — install them in the consumer application if they are not already present:

```bash
pnpm add react@^19 react-dom@^19 tailwindcss@^4

# Opsional, hanya bila memakai komponen Form:
pnpm add react-hook-form zod @hookform/resolvers
```

`react-hook-form`, `zod`, and `@hookform/resolvers` are **optional peers**.
Consumers that do not use `Form` do not need to install them.

#### Import matrix

| Import | Purpose |
|---|---|
| `@bpsprovkaltara/design-system` | Public API barrel + all-in-one CSS side effect |
| `@bpsprovkaltara/design-system/components/ui/*` | Targeted UI modules. CSS is **not** guaranteed to come along via subpaths |
| `@bpsprovkaltara/design-system/patterns/*` | Targeted patterns |
| `@bpsprovkaltara/design-system/hooks/*` | Targeted hooks |
| `@bpsprovkaltara/design-system/utils` | `cn`, safe for RSC (no `'use client'`) |
| `@bpsprovkaltara/design-system/styles.css` | Compiled all-in-one CSS, **including** preflight |
| `@bpsprovkaltara/design-system/tokens.css` | Tokens + `@theme` + DS utilities, **without** preflight |
| `@bpsprovkaltara/design-system/fonts.css` | Google Fonts CDN, opt-in |
| `@bpsprovkaltara/design-system/tailwind-preset` | Empty shim, **deprecated** — do not use for new integrations |

#### Import CSS

Import the CSS **exactly once** at the application root. Do not import `styles.css` and
`tokens.css` together.

**Non-Tailwind consumers** — use the all-in-one file:

```ts
import '@bpsprovkaltara/design-system/styles.css'
```

**Tailwind 4 consumers** — your application already has its own preflight, so
`styles.css` would duplicate the base/reset. Use `tokens.css`:

```css
@import "tailwindcss";                                  /* preflight aplikasi, sekali saja */
@import "@bpsprovkaltara/design-system/tokens.css";     /* token + tema DS, tanpa preflight */
@source "../node_modules/@bpsprovkaltara/design-system/dist";  /* generate kelas komponen DS */
```

`tokens.css` imports `tw-animate-css` for the enter/exit animations of dialogs,
sheets, menus and other overlays. If your package manager does not expose the
design system's dependencies to your app (for example a strict `node_modules`),
add it yourself: `bun add tw-animate-css`. Registry consumers get it listed as a
dependency of the `bps-tokens` item.

Tailwind 4 consumers that use component subpaths must also import
`tokens.css`, and should avoid the root barrel so they are not affected by the
side effects of `styles.css`.

Follow the [Tailwind v4 documentation](https://tailwindcss.com/docs/installation) for
your stack — for example, adding the `@tailwindcss/vite` plugin to
`vite.config.ts`. This package is already CSS-first.

#### Fonts

Since v4.0.1, `styles.css` **no longer** loads Google Fonts, to avoid
render-blocking and privacy issues. Consumers provide their own fonts.

| Token | Family | Weight |
|---|---|---|
| `--font-sans` | IBM Plex Sans | 400, 500, 600, 700 |
| `--font-mono` | IBM Plex Mono | 400, 500 |
| `--font-display` | Fraunces | 300–900 (opsz 9–144) |

```ts
// Next.js — disarankan; self-host otomatis, tanpa render-block
import { IBM_Plex_Sans, IBM_Plex_Mono, Fraunces } from 'next/font/google'
```

```css
/* Atau jalur CDN opt-in — paling mudah, bukan default */
@import "@bpsprovkaltara/design-system/fonts.css";
```

The tokens already have system fallbacks (`system-ui`, `serif`, `monospace`), so text
is still displayed before the custom fonts load.

#### Usage example

```tsx
import { Button, KpiCard, StatusBadge } from '@bpsprovkaltara/design-system'

export function Example() {
  return (
    <div className="space-y-4">
      <StatusBadge variant="approved" />
      <Button>Simpan</Button>
      <KpiCard title="Responden" value="1.240" helper="+8% bulan ini" />
    </div>
  )
}
```

---

### Token system

Tokens are organized in three layers:

1. **Primitive** — `--navy-*`, `--amber-*`, `--emerald-*`, `--crimson-*`,
   `--slate-*`, `--warm-*`.
2. **Semantic** — `--surface-*`, `--content-*`, `--border-*`, `--brand-*`,
   `--feedback-*`, `--data-*`, `--chart-*`, `--map-tier-*`.
3. **Compatibility** — shadcn aliases (`--background`, `--primary`, `--card`,
   `--input`) and the `@theme` mapping to Tailwind utilities.

Color values are generally bare HSL and are used as `hsl(var(--token))`.
Exceptions: `--warm-50`, `--warm-100`, and `--warm-200` are already wrapped in
`hsl()` — use `var(--warm-*)` directly, or the `--warm-*-hsl` variants if you
need the raw HSL components.

#### Theme variants

One family, three variants, chosen with the `data-ds-theme` attribute on
`<html>` or any wrapper. `internal` is the default (no attribute).
`teknis` is for data and technical-support apps such as Sigura.
`eksternal` is for public service apps such as SEBATIK and is light only.
Variants override part of layers 2 and 3 only; components and the
API do not change, and `.dark` combines with `internal` and `teknis`. See the
**Foundations → Varian Tema** showcase page and DESIGN.md.

```html
<html lang="id" data-ds-theme="teknis">
```

To start a technical app:

1. Set the attribute on `<html>` (dialogs and popovers render in `<body>`) and load
   Archivo 600/700 next to the IBM Plex families.
2. Build pages from `AppShell` → `PageHeader` → a padded body. Leave `PageHeader`
   outside the padding so its grid spans the page.
3. For maps, pass `createMapStyle({ dark })` to MapLibre and insert data layers
   before `MAP_LABEL_LAYER`.

The full example is `/prototypes/teknis` in the showcase
(`src/pages/prototypes/TeknisPage.tsx`); Sigura is the pilot application.

The legacy component-specific tokens (`--button-*`, `--input-*`) have been **removed**. Do not
bring them back without a real need and complete wiring; components
use semantic tokens or compatibility aliases.

### Directory structure

```text
src/
├── components/
│   ├── ui/          # Primitif shadcn + komposit BPS
│   ├── patterns/    # Pola tingkat tinggi (EmptyState)
│   ├── showcase/    # Helper dokumentasi (SectionHeader, CodeBlock, ColorSwatch)
│   └── layout/      # Sidebar.tsx — navigasi showcase
├── hooks/           # Hook publik
├── layouts/         # ShowcaseLayout.tsx
├── lib/             # utils.ts (helper cn)
├── pages/
│   ├── overview/    # OverviewPage, InstallationPage
│   ├── foundations/ # ColorsPage, TypographyPage, SpacingPage
│   ├── components/  # Halaman showcase per komponen
│   └── prototypes/  # Prototipe halaman penuh
├── test/            # setup.ts
├── index.ts         # API publik library
├── main.tsx         # Entry showcase
└── tailwind-preset.ts   # Shim kompatibilitas, deprecated
colors_and_type.css      # Token + directive CSS-first Tailwind 4
tokens.css, fonts.css    # Kontrak CSS konsumen
design/
└── design-tokens.json   # Ekspor token
```

## Deployment

```bash
bun run build:lib
```

Output in `dist/`:

| File | Contents |
|---|---|
| `index.js` | ESM, per-module (`preserveModules`) |
| `index.cjs` | CommonJS |
| `index.d.ts` | Type declarations |
| `styles.css` | All-in-one: preflight + utilities + tokens, for non-Tailwind |
| `tokens.css` | Tokens + `@theme` + DS utilities, **without** preflight |
| `fonts.css` | `@import` of the Google Fonts CDN, opt-in |
| `tailwind-preset.js` / `.cjs` / `.d.ts` | Deprecated shim |

Releases run automatically through `.github/workflows/release.yml` when a `v*` tag is pushed:

- A `v4.*` tag from the `main` branch → dist-tag `latest`.
- A `v3.*` tag from the `v3` branch → dist-tag `legacy`.

The workflow verifies that `version` in `package.json` matches the tag before
publishing. The version bump is done manually before creating the tag.

## Contributing

In short (details: [docs/development.md](./docs/development.md), the
Contributing section):

- React symbols use PascalCase; component file names use kebab-case.
- Use named exports and export the props types that are part of the public API.
- The `@/` alias points to `src/`. Combine conditional classes with `cn()`.
- Use semantic tokens or Tailwind utilities — do not hardcode colors in components.
  Keep light and `.dark` support.
- UI copy uses formal Indonesian without emoji; format numbers with
  `Intl.NumberFormat('id-ID')`.
- Preserve keyboard navigation, focus states, labels, semantic HTML, and ARIA attributes.
- Add `'use client'` only to modules that genuinely need a client boundary
  or must be compatible with client-component consumers.
- Do not edit `dist/` — it is build output, not source.
- Update consumer documentation and `CHANGELOG.md` when consumer-facing behavior changes.

### Component checklist

A component is not finished until these six items are met:

1. **Implementation** — source in `src/components/ui/` or `src/components/patterns/`.
2. **Export** — update `src/index.ts` and make sure the subpath matches
   `package.json#exports`.
3. **Tests** — a `.test.tsx` next to the source.
4. **Showcase** — a page in `src/pages/components/`.
5. **Route** — keep in sync in `src/App.tsx`.
6. **Navigation** — keep in sync in `src/components/layout/Sidebar.tsx`.

For small changes to a component that already lives on a combined page, it is enough to
update the relevant demo, route, and navigation — do not create duplicate routes
just to satisfy the checklist mechanically.

### Testing

```bash
bun run test
bun run test:coverage
```

Test files sit next to the component and end in `.test.tsx`. Coverage
targets `src/components/**`.

| Type of change | Minimum checks |
|---|---|
| Documentation only | Check paths and identifiers, review the diff, `git diff --check` |
| Types or pure utilities | `bun run typecheck`, `bun run lint`, related tests |
| Component or hook | `bun run typecheck`, `bun run lint`, `bun run test`, check interaction and accessibility |
| Tokens or CSS | `bun run build:lib`, check light/dark and Tailwind/non-Tailwind consumers |
| Public exports or build configuration | `bun run build:lib`, check ESM/CJS/types/subpaths and CSS output |
| Route or showcase | `bun run build`, check direct routes, navigation, responsive layout |
| Dependency or release | The relevant checks above + `bun audit` |

`vitest.config.ts` currently sets thresholds of 67% statements, 74% branches,
62% functions, and 68% lines (a ratchet; baseline in [testing](docs/testing.md)). That is **not** a repo-wide 80% gate. The ≥80% target
applies to new or changed code, including error paths and important interactions.

## Security

- Validate external data at component boundaries — especially URLs, files, form
  values, and table data.
- Do not render raw HTML. If `dangerouslySetInnerHTML` is truly
  required, sanitize first.
- Do not hardcode tokens, credentials, private URLs, or personal data, and do not
  log payloads that may contain BPS personal data.
- Keep runtime dependencies as explicit dependencies or peers — do not
  bundle a copy of React.
- CDN fonts must not be made the default because of privacy and
  availability implications.
- Do not degrade accessibility when replacing Radix primitives with custom
  markup.

Report vulnerabilities privately to the maintainers; do not open a public GitHub issue.

Reporting contact: filled in by the operator — not yet determined.

## Documentation

| File | Contents |
|---|---|
| [DESIGN.md](./DESIGN.md) | Normative design tokens + package consumption guide (AI agents) |
| [docs/guide.md](./docs/guide.md) | Usage guide |
| [CLAUDE.md](./CLAUDE.md) / [AGENTS.md](./AGENTS.md) | Invariants, test matrix, Definition of Done |
| [docs/upgrading.md](./docs/upgrading.md) | v3 → v4 migration |
| [CHANGELOG.md](./CHANGELOG.md) | Change history |
| [docs/architecture.md](./docs/architecture.md) | Architecture |
| [docs/development.md](./docs/development.md) | Development guide, scripts, and quality gates |
| [docs/testing.md](./docs/testing.md) | Verification ladder; no DB and no login |
| [docs/api.md](./docs/api.md) | API contract |
| [docs/operations.md](./docs/operations.md) | Deployment and operations |
| [docs/consumer-chrome.md](docs/consumer-chrome.md) | Shell boundaries, router links, and consumer-owned features |
| [docs/form-containers.md](docs/form-containers.md) | Modal, drawer or kelola page for a form, and its size |
| [ADR 0001](docs/adr/0001-record-architecture-decisions.md) | Recording architecture decisions |
| [ADR 0002](docs/adr/0002-no-motion-js-dependency.md) | Motion without an additional JavaScript dependency |
| [ADR 0003](docs/adr/0003-distribute-via-shadcn-registry.md) | Distribution through the shadcn registry, not an npm package |
| [PRODUCT.md](PRODUCT.md) | Product facts, users, library/showcase boundaries |
| [ui_kits/dashboard/README.md](ui_kits/dashboard/README.md) | Dashboard prototype and data/visual boundaries |
| [SKILL.md](SKILL.md) | Package skill guide for consumers |
| [.claude/skills/release-tag/SKILL.md](.claude/skills/release-tag/SKILL.md) | Library release tag procedure |


### Links

- Showcase: <https://design.kaltarastats.id>
- Repository: <https://github.com/bpsprovkaltara/design-system>
- Issues: <https://github.com/bpsprovkaltara/design-system/issues>

### License

`UNLICENSED` — for internal use by BPS Provinsi Kalimantan Utara. The package
is published to private GitHub Packages, not the public npm registry.
