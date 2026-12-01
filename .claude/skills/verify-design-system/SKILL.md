---
name: verify-design-system
description: Verify the Vite showcase and design-system registry with headless Chromium when a change needs evidence of user- or consumer-visible behavior.
---

# Verify design-system

Read `docs/testing.md` for prerequisites and repository commands, then select features in `features/README.md`. Run only in this session's worktree. Node 24, Bun matching `packageManager`, repository dependencies, and Playwright Chromium (`bunx playwright install chromium --only-shell`) are required. There is no database or account.

## Launch and doctor

From the repository root, run `scripts/verify-design-system.sh`. The helper checks that `registry.json` and `public/r/` are absent to avoid overwriting another session's output; if either exists, use a clean worktree. It builds the registry and showcase in temporary directories, then starts its own Vite preview on a free loopback port. It checks the registry response and button content against source before driving the browser. Any failure exits nonzero.

## Drive

The helper uses `scripts/browser-slot.sh` and headless Playwright Chromium. Automated evidence currently covers navigation to `/components/buttons`, the button example, switching to the dark theme, and the `/r/button.json` response. For consumer installation, run `scripts/verify-registry-consumer.sh`: it creates a temporary Vite app, installs `@bps/button` from the local registry, builds it, and clicks the button. Installation requires access to the npm package registry. Other routes in the feature map need additional driving; do not claim them verified merely because the helper passed. Do not use the user's Chrome or another session's server.

## Evidence

`test-results/verify/buttons/screenshot.png`, `aria.yml`, and `registry.json` hold the results. Consumer evidence is in `test-results/verify/konsumen/`: screenshot, ARIA snapshot, and installation, shadcn and build logs. Inspect evidence after the helper completes. Do not commit these artifacts. For other features, save action and outcome evidence in `test-results/verify/<feature>/`.

## Cleanup and helpers

Both helpers perform launch, doctor, drive and cleanup. They close the browsers and servers they created and remove temporary builds and registry files created during the run; evidence is retained. If forcibly stopped, inspect the recorded processes and paths before cleanup; do not kill processes by name. `scripts/browser-slot.sh` is the machine slot wrapper; do not run the browser outside a slot.

Use `/maintain-verification-skill` to review the feature map when features change.
