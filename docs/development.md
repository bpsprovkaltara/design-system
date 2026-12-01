# Developing the BPS Kaltara Design System

## Prerequisites

Use Node 24 from `.node-version` for Vitest and TypeScript tooling, and Bun 1.3.14 from `package.json`. Consumers do not inherit the Node tooling requirement. Check `node --version` and `bun --version`; `preinstall` rejects npm and pnpm. The resolved `bun.lock` versions are React 19.2.6, Vite 8.0.11, TypeScript 6.0.3 and Vitest 4.1.5.

## Local setup

```bash
git clone https://github.com/bpsprovkaltara/design-system.git
cd design-system
bun install
bun run dev
```

The showcase runs at http://localhost:5173. Do not edit `dist/` or `node_modules/` by hand.

## Scripts

The scripts below are defined in `package.json`. Run each with `bun run <script>` unless it runs automatically as a lifecycle hook.

| Script | Purpose |
|---|---|
| `preinstall` | Restrict package installation to Bun. |
| `dev` / `preview` | Start Vite development / preview server. |
| `build` | Type-check and build the showcase. |
| `build:lib` | Build the library and copy CSS assets. |
| `prepublishOnly` | Run `build:lib` before publishing. |
| `test` / `test:watch` / `test:ui` / `test:coverage` | Run Vitest once, watch, open its UI, or measure coverage. |
| `lint` / `lint:fix` | Run ESLint, optionally applying fixes. |
| `format` / `format:check` | Format source files or check formatting. |
| `typecheck` | Run TypeScript without emitting files. |
| `check` | Run lint, typecheck and tests. |
| `prepare` / `prepare:hooks` | Install Husky hooks. |
| `registry:build` | Generate the shadcn registry and build its public JSON files. |

The showcase and library builds share `dist/`; the last build determines its contents. `prepare` installs hooks and does not build the library.

## Branching and commits

This is an internal repository. Use `feat/`, `fix/`, `chore/`, or `docs/` branches and open a PR to `main`; the v3 legacy line is separate. Use Conventional Commits with an optional scope and a lowercase imperative subject of at most 72 characters. The documented process requires at least one approval before the author merges and deletes the branch. Agents require an explicit request to commit or push.

## Adding a feature

1. Read `AGENTS.md` and Git status; identify public API and consumer impact.
2. Implement in `src/components/ui/` or `src/components/patterns/` with named exports and public prop types.
3. Keep `src/index.ts` and `package.json` exports aligned, and add colocated regression tests.
4. Update the relevant showcase page, `src/App.tsx` route and `src/components/layout/Sidebar.tsx` navigation. Components already shown on a combined page need no duplicate route.
5. Run the relevant checks and document consumer-facing or release changes.

## Code conventions

Use PascalCase React symbols, kebab-case component files, `@/` for internal source and `cn()` for conditional classes. Keep props and state immutable. Use semantic color tokens and Tailwind utilities, support light and dark mode, and preserve keyboard navigation, semantic HTML, focus, labels and ARIA. UI copy uses formal Indonesian and numbers use `Intl.NumberFormat('id-ID')`. Navigation components provide `asChild` or `renderLink`, without a Next.js dependency. `tokens.css` and [DESIGN](../DESIGN.md) define the tokens.

## Testing

```bash
bun run typecheck
bun run lint
bun run test
```

See [testing](testing.md) for the verification ladder and current coverage ratchet. Tests use Vitest, Testing Library and jsdom and live next to source. The target for new or changed code is at least 80%; do not exclude files to meet the threshold. CSS, public API and build changes also require a library build and relevant consumer integration checks. Showcase changes require a build and navigation and responsive checks. Dependency and release changes also require an audit. For documentation-only changes, verify paths, links and versions and run `git diff --check`.

## Debugging

- Preserve a visible focus indicator for `CommandInput`, using the wrapper and focus-visible styling where appropriate.
- Use `var(--warm-50)` directly, or `hsl(var(--warm-50-hsl))`; do not wrap the already formatted `--warm-50` value in `hsl()`.
- If styling is missing, choose the CSS entry for the consumer toolchain and include `dist` in Tailwind source detection; avoid duplicate preflight.
- The package does not load fonts by default. The showcase uses an HTML link; consumers choose self-hosted fonts or an opt-in CDN.
- For `require is not defined` or React Server Component issues, inspect external dependencies, `preserveModules`, exports and client directives.

## Contributing

A PR should describe the API, type and CSS contract, include relevant tests and showcase changes, and address accessibility and light/dark modes. Update documentation and `CHANGELOG.md` for release-facing behavior. Do not stage secrets, generated output or another person's work. See [operations](operations.md), [API](api.md), [guide](guide.md), and [consumer chrome](consumer-chrome.md).
