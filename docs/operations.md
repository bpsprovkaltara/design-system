# Design system operations

## Environment

| Environment | Configuration |
|---|---|
| Development | Vite at http://localhost:5173 |
| Production showcase | `design.kaltarastats.id` in `docker-compose.yml`, internal port 8081 |
| Library v4 | `main`, `latest` dist-tag |
| Legacy library v3 | `v3`, `legacy` dist-tag |

Product documentation uses HTTPS, but Compose configures the `web` entrypoint without TLS labels. Actual TLS termination, staging, SSH host/user/path and contacts are operator-maintained and not established here.

## Environment variables

The showcase declares no runtime credentials; Docker sets `NODE_ENV=production`. Publishing uses `NODE_AUTH_TOKEN` supplied from workflow `GITHUB_TOKEN`; private registry consumers use a `read:packages` token in their environment or user npmrc. Do not commit tokens. The `@bpsprovkaltara` scope points to `https://npm.pkg.github.com`.

## Build and image

The two-stage Dockerfile uses `oven/bun:1.4.5-slim`, installs with `bun install --frozen-lockfile --ignore-scripts`, then runs `bun run registry:build && bun run build`. The runtime installs `serve@14.2.4`, copies `dist`, runs as non-root `bun`, and serves port 8081 with `bun run --bun serve dist -l 8081 -n` (no clipboard). `public/serve.json` limits the SPA fallback to the showcase routes and turns off directory listing, so a missing file or a bare directory returns 404.

The library build emits ESM, CJS, types, compiled `styles.css`, and raw `tokens.css` and `fonts.css`. Library and showcase builds share `dist`; build the appropriate target rather than assuming one output serves both.

## Deploy procedure

```mermaid
flowchart LR
  Source[Source and lockfile] --> Image[Showcase Docker build]
  Image --> Compose[Compose web service]
  Compose --> Traefik[proxy_network and web entrypoint]
  Tag[Annotated version tag] --> Verify[Release CI checks]
  Verify --> Package[GitHub Packages latest or legacy]
```

Traefik and its configured entrypoint must already be available, as must the external `proxy_network`.

A deploy is complete only when `bun run registry:build && node scripts/registry-live-check.mjs` passes on the deployed commit.

```bash
docker network inspect proxy_network
# Only if the network is absent and the operator manages it:
docker network create proxy_network
docker build -t design-system:latest .
docker run --rm -p 8081:8081 design-system:latest
docker compose up -d --build
docker compose ps
docker compose logs --tail=100
```

Compose defines service `web`, container `design-system`, restart `unless-stopped`, and a Traefik router for `design.kaltarastats.id` on the `web` entrypoint and port 8081. Its Nginx comment is historical; the runtime uses `serve`.

CI checks on `main` and `v3` include frozen install, typecheck, lint, client directive checks, tests, library build and showcase build; CI does not deploy Docker. `release.yml` runs checks for `v*` tags, checks the manifest version, selects the `legacy` tag for major 3 or `latest` otherwise, and publishes to GitHub Packages. See the [release-tag skill](../.claude/skills/release-tag/SKILL.md). Do not publish, tag or push without a task-specific request.

The registry build (`bun run registry:build`) generates `registry.json` from source and writes `public/r/*.json`; neither is committed. Vite copies the registry to `dist/r/`. Items are available at `https://design.kaltarastats.id/r/<item>.json`; consumers configure namespace `@bps` and use `shadcn add @bps/<item>`. For local checks, set `REGISTRY_BASE_URL=http://localhost:4010` when building and serve `public/` on that port. See `docs/adr/0003-distribute-via-shadcn-registry.md`.

Apps track their registry copies with `scripts/bps-ui.mjs` (registry item `bps-ui-sync`) and `bps-ui.lock.json`; see `docs/adr/0005-consumer-lock-file.md`. Run `node scripts/bps-ui.mjs <command>` in the app:

| Command | Network | Behavior |
|---|---|---|
| `adopt` | yes | Records existing copies; lists those that differ from the registry |
| `check` | no | Exits 1 if a copy differs from the recorded version; for CI |
| `status` | yes | Lists outdated, differing and forked items |
| `update [item...]` | yes | Updates outdated or named items; refuses while a copy has local edits, or when a differing app file is not in the lock |
| `update <item> --overwrite` | yes | Discards local edits of the named items only |

## Health check and monitoring

The showcase uses SPA fallback rather than a library health endpoint; inspect container status, logs, HTTP root and deep routes, CSS and fonts. The Dockerfile has no HEALTHCHECK. Monitoring, intervals and escalation contacts are operator-maintained. A CDN font failure should fall back rather than stop the application.

## Backup and restore

There is no library or showcase database. Retain source, tags, lockfile, deployment configuration and accepted images for rebuilding. Image retention, Traefik configuration and host backup arrangements are operator-maintained. Never place registry credentials in public backups.

## Rollback

Compose builds from source without a registry image tag, so `docker compose pull` is not a guaranteed rollback. Restore a known source revision and configuration, then run `docker compose up -d --build` under the operator's procedure. Image retention and rollback tagging are operator-maintained. Library consumers can pin an earlier package version and review [upgrade notes](upgrading.md); do not move published release tags.

## Incident playbook

| Symptom | Investigation |
|---|---|
| 502, 503 or timeout | Check Compose status and logs, web service, `proxy_network`, host/port/entrypoint labels and Traefik |
| Build fails | Check Bun/Node, `bun.lock`, typecheck, configuration and peers; do not regenerate the lockfile without reason |
| Old or missing styles | Check package version and exports; import `styles.css` for non-Tailwind or `tokens.css` and `@source dist` for Tailwind 4 exactly once |
| Font fallback | Inspect `index.html`, network and Google Fonts CSP; consumers supply or self-host fonts; `fonts.css` is opt-in |
| Publish fails | Check tag against manifest, `packages:write` permissions and registry without printing tokens |
| RSC error | Check client boundaries and subpath/utility imports; do not add Next APIs to the showcase |

Self-hosted showcase WOFF2 files have not been implemented. Production escalation and host internet access are operator-maintained.
