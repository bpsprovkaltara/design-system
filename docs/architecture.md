# BPS Kaltara Design System architecture

## Principles

A single source tree contains the private library and showcase SPA. Repository-owned shadcn/ui primitives build on Radix; composites and patterns compose primitives, and showcase pages compose examples. Consumers use the public exports rather than arbitrary internal paths.

## Tech stack

| Area | Technology and version source |
|---|---|
| Library and showcase | React 19.2.6, TypeScript 6.0.3 and Vite 8.0.11, resolved in `bun.lock` |
| Testing | Vitest 4.1.5, Testing Library and jsdom; versions resolve in `bun.lock` |
| Tooling | Bun 1.3.14 in `package.json`; Node 24 in `.node-version` for Vitest and TypeScript |
| UI | Tailwind 4 CSS-first, React Router 7, shadcn/ui new-york and Radix UI |

## System context

```mermaid
C4Context
  Person(dev, "BPS developer", "Builds internal applications")
  Person(designer, "Designer", "Reviews components and tokens")
  System(showcase, "Vite showcase", "Interactive reference")
  System(ds, "Design library", "React, CSS and types")
  System_Ext(app, "Consumer application", "Owns data, auth and routing")
  Rel(dev, showcase, "Learns from examples")
  Rel(designer, showcase, "Reviews")
  Rel(app, ds, "Imports")
  Rel(showcase, ds, "Renders shared source")
```

## Structure and layers

| Area | Responsibility |
|---|---|
| `src/components/ui/` | BPS primitives and composites |
| `src/components/patterns/` | Higher-level patterns |
| `src/hooks/` | Public hooks |
| `src/pages/` | Showcase and prototype pages |
| `src/components/layout/`, `src/components/showcase/` | Showcase navigation and helpers |
| `src/index.ts`, `src/utils.ts` | Public barrel and utility entry |
| `tokens.css` | Token, `@theme` and utility source |
| `colors_and_type.css` | All-in-one entry with preflight; imports tokens |
| `fonts.css` | Optional CDN font entry |
| `ui_kits/dashboard/` | Separate prototype |

```mermaid
flowchart LR
  A[Primitive scales] --> B[Semantic tokens]
  B --> C[shadcn and Tailwind aliases]
  C --> UI[Primitives and composites]
  UI --> P[Patterns]
  UI --> S[Showcase]
  P --> S
  UI --> App[Consumer]
  P --> App
```

The conceptual layers are primitive scales, semantic roles and compatibility/`@theme`. The shadcn aliases physically reside in the semantic block. Do not reintroduce old component-specific tokens. Bare HSL values use `hsl(var(--token))`; warm-50/100/200 already include `hsl()`, so use the variable directly or its raw `-hsl` counterpart. [DESIGN](../DESIGN.md) is normative.

## Request flow

```mermaid
sequenceDiagram
  participant Developer
  participant Showcase
  participant Library
  participant Consumer
  Developer->>Showcase: Open an example route
  Showcase->>Library: Render source components
  Consumer->>Library: Import ESM/CJS, types and CSS
  Consumer->>Consumer: Manage fetching, auth and routing
```

The library build preserves modules and strict entry signatures, emitting ESM, CJS and declarations. Runtime and peer dependencies are externalized to avoid bundling React and problematic `require` shims. `scripts/copy-css-assets.mjs` copies additional source CSS. The showcase and library both build into `dist/`; their outputs should not be assumed to coexist after the last build.

## Security model

Treat external data, URLs, files and forms as untrusted. Sanitize raw HTML when it is necessary, and do not log personal data or credentials. Consumers control production fonts; the CDN is opt-in. Modules using hooks and interactions retain a client boundary for React Server Components, while utilities have a separate entry. Do not add a Next.js dependency to solve consumer routing.

## External integrations

The package is published to GitHub Packages. The showcase loads fonts via links in `index.html`; readable fallbacks remain when the CDN is unavailable. See [operations](operations.md) for Docker, Traefik and release CI.

## Lint contract

`eslint.config.js` checks source and CI checks client directives on UI components using hooks. Internal `@/` imports point to `src`; public components use named exports and prop types, with tests beside source. Lint alone does not prove token or consumer integration contracts.

## Design decisions

Owned shadcn source supports local changes but requires manual upstream updates. Three token layers separate scales, roles and compatibility. Vite emits ESM, CJS, declarations and subpaths; Tailwind 4 CSS-first replaces the old preset. Motion uses existing CSS and React facilities, as recorded in [ADR 0002](adr/0002-no-motion-js-dependency.md); [ADR 0001](adr/0001-record-architecture-decisions.md) records the ADR format.

## Exceptions

`use client` supports consuming RSC applications; this repository is not a Next.js application. Next.js, Laravel and HTML examples in the [guide](guide.md) show consumer integrations. The deprecated `tailwind-preset` shim is retained for compatibility, not new usage.
