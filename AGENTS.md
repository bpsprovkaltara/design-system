# Agent guidance — design-system

## Project identity

Private `@bpsprovkaltara/design-system` React component library and Vite showcase.

## Stack

See [architecture](docs/architecture.md) and `package.json`/`bun.lock` for the stack and resolved versions.

## Commands

```bash
bun install
bun run dev
bun run build
bun run build:lib
bun run preview
bun run typecheck
bun run lint
bun run test
bun run test:coverage
bun run check
```

See [development](docs/development.md) for additional scripts and setup.

## Source of truth

Use `package.json` and `bun.lock` for versions, scripts, entry points and exports; tool configuration for build/test behavior; source and tests for behavior; then documentation. Check official documentation matching the installed versions for framework APIs.

## Structure / Layers

See [architecture](docs/architecture.md), [guide](docs/guide.md) and [consumer chrome](docs/consumer-chrome.md). This repository is not a Next.js app. Keep `package.json` exports, `src/index.ts` and `build:lib` synchronized.

## Invariants and flows

- Use PascalCase React symbols, kebab-case component filenames, named exports and public prop types. Use `@/` for internal source and `cn()` for conditional classes. Do not mutate props or state.
- Use semantic tokens or Tailwind utilities; do not hardcode colors. Maintain light and dark themes, keyboard navigation, focus, labels, semantic HTML and ARIA.
- User-facing UI copy is formal Indonesian without emoji; format numbers with `Intl.NumberFormat('id-ID')`.
- Add `'use client'` only where required for client components or consumer compatibility. Navigating components must expose `asChild` or `renderLink`; do not import Next.js into the package.
- For new or changed components, check implementation, public exports, adjacent tests, showcase page, route and sidebar. For an existing component, update the relevant items without creating duplicate routes merely to satisfy the checklist.

## Security

Validate external URLs, files, forms and table data at boundaries. Do not render unsanitized HTML, hardcode credentials, private URLs or personal data, or log personal data. Keep runtime dependencies and peers explicit and do not bundle React. Run `bun audit` before dependency releases. Do not make CDN fonts the default. Preserve Radix accessibility when replacing primitives.

## How to work

Inspect the working tree and preserve others' changes. Make targeted changes, state material assumptions, and verify examples against the actual consumer framework. Do not commit, push or publish without a task-specific request.

If `../../WORKFLOW.md` exists, this repo lives in the owner's workspace: read and follow the relevant workspace rules as an addition. If it does not exist, the instructions in this repo are enough; the absence of workspace docs or tools is not a blocker to developing the project.

## Verification

| Change | Minimum checks |
|---|---|
| Documentation | Verify paths and identifiers; review diff; `git diff --check` |
| Types or pure utility | `bun run typecheck`, `bun run lint`, relevant tests |
| Component or hook | Typecheck, lint, tests; verify interaction and accessibility |
| Tokens or CSS | `bun run build:lib`; check light/dark and Tailwind/non-Tailwind consumers |
| Export or build | `bun run build:lib`; check ESM, CJS, types, subpaths and CSS |
| Showcase | `bun run build`; check routes, navigation and responsive layouts |
| Dependencies or release | Relevant checks and `bun audit` |

Coverage gates are defined in `vitest.config.ts`; target at least 80% for new or changed code, including errors. Never report a check as passing unless run. See [testing](docs/testing.md).

## Definition of Done

Meet the request without unrelated changes; retain or document compatibility, run the relevant checks, assess accessibility, dark mode, privacy and security, update public docs and changelog when consumer behavior changes, and report any checks not run.

## References

`README.md`; `PRODUCT.md`; `DESIGN.md`; `docs/architecture.md`; `docs/api.md`; `docs/operations.md`; `docs/development.md`; `docs/testing.md`; `docs/consumer-chrome.md`; `docs/guide.md`; `docs/upgrading.md`; `docs/adr/`.

<!-- SKILL-ROUTING:START -->
## Skills

| Skill | Trigger |
|---|---|
| `release-tag` | Preparing an annotated library release tag |
| `verify-design-system` | Verifying showcase or registry behavior in a browser |
<!-- SKILL-ROUTING:END -->
