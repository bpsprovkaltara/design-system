# Testing

Workspace rules are in `TESTING.md`; this document describes their application to this repository.

## Lanes and commands

The repository uses browser and Docker lanes. The Docker lane builds the showcase image; its image job is tracked separately. Component tests use Vitest on Node 24 (`.node-version`), jsdom and Testing Library. The Node pin applies to repository tooling, not package or registry consumers. Vitest Browser Mode is not part of the current test contract.

| Script | Purpose |
|---|---|
| `bun run check` | Lint, typecheck and tests; there is no separate unit project, so `test` is the fast tier |
| `bun run lint` | ESLint for `src`, including test rules; CI adds `--max-warnings 0` |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run test` | Complete Vitest/jsdom suite |
| `bun run test:coverage` | Tests with coverage thresholds, as run in CI |

## Verification ladder

| Scope | Checks |
|---|---|
| Quick | `bun run check`, or `bunx vitest run <file>` for one file |
| Standard | `bun run test` |
| Complex | Add `bun run build:lib` for CSS, public API or build changes; add `bun run build` for showcase or route changes |
| High risk | Add `bun run test:coverage` and test the built package in Tailwind, non-Tailwind and RSC consumers before release |

`build:lib` and `build` rewrite tracked `dist/`; avoid including unrelated generated changes.

## CI

The `quality` job runs typecheck, lint, the `"use client"` directive check, `test:coverage`, library build and showcase build. The `security` job runs `bun audit --audit-level=high`, gitleaks on the PR range or push HEAD, and zizmor on workflows. `release.yml` publishes to GitHub Packages; its retirement is described in ADR 0003.

## Coverage

The V8 provider measures shipped source roots listed in `vitest.config.ts`: UI and pattern components, hooks, lib, `src/index.ts`, `src/utils.ts`, and `src/tailwind-preset.ts`. Showcase files are excluded and checked through `bun run build`. The config documents exclusions; review the list when package exports or the registry change.

| Metric | Baseline on 2026-11-03 | Measured on 2026-12-31 | Threshold |
|---|---:|---:|---:|
| Lines | 68.48% | 89.54% | 89% |
| Functions | 62.47% | 86.37% | 86% |
| Branches | 74.56% | 84.63% | 84% |
| Statements | 67.89% | 88.65% | 88% |

The historical baseline was identical across three Node 22 and three Node 24 runs, each with 232 passing tests. Thresholds are the floored values of the latest measurement and should only increase. Older thresholds counted only `src/components/**`, including showcase, and were not run in CI.

## Test lint rules

The test block in `eslint.config.js` enforces `vitest/expect-expect`, `vitest/no-focused-tests`, `vitest/no-disabled-tests`, `vitest/no-conditional-expect`, `vitest/valid-expect` (`maxArgs: 2`), `vitest/no-identical-title`, and `@eslint-community/eslint-comments/require-description`. A temporary skip needs an `eslint-disable` reason linked to an issue. `eslint-plugin-playwright` rules are not yet applied to verification helpers.

## Data and accounts

The library has no database or login accounts, so it has no per-worktree test database or role matrix. Login and chrome components are tested with Vitest; real login flows are tested in consumer applications.

There is no comprehensive browser E2E suite. The registry consumer check uses headless Playwright Chromium through a browser slot.

## Registry consumer check

`scripts/verify-registry-consumer.sh` copies `scripts/registry-consumer/` to a temporary Vite app, installs `@bps/button` and `bps-ui-sync` from a local registry, exercises `bps-ui.mjs`, builds the app and clicks the button in headless Chromium. It needs access to the npm registry and is not part of CI. Evidence goes to `test-results/verify/konsumen/`.
