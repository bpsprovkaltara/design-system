# BPS Kaltara Design System consumption guide

v4 integration guide, based on current exports and CSS source. [DESIGN](../DESIGN.md) holds normative tokens; [API](api.md) holds the library contract. Chrome and framework link integration: [consumer-chrome](consumer-chrome.md); version changes: [upgrading](upgrading.md) and [CHANGELOG](../CHANGELOG.md).

## Prerequisites and installation

Choose the path that fits your app: v4 React >=19/Tailwind >=4, Node >=20; v3 legacy React18/Tailwind3.4. Registry scope @bpsprovkaltara uses GitHub Packages; read:packages credentials from environment/home npmrc, without committed tokens. npmrc setup in [README](../README.md#quick-start).

```bash
pnpm add @bpsprovkaltara/design-system@latest
# Optional peers when using Form:
pnpm add react-hook-form zod @hookform/resolvers
```

Use exported package components instead of copying local primitives without reason. You do not need to run the shadcn CLI to use package components; components.json is generator config only when the app maintains its own source.

## Choosing a stylesheet

| Consumer | Entry |
|---|---|
| No Tailwind pipeline | styles.css compiled, with preflight |
| Tailwind4 that already has preflight | tokens.css source, without preflight |
| Font CDN opt-in | fonts.css; not the default |

Tailwind consumers need source dist to generate component classes. @source paths are relative to the app CSS file; match your actual depth.

```css
@import "tailwindcss";
@import "@bpsprovkaltara/design-system/tokens.css";
@source "../node_modules/@bpsprovkaltara/design-system/dist";
@source "../src";
```

Do not import styles.css and tokens.css together. Component subpaths do not bundle CSS. The barrel includes all-in-one CSS; use targeted module imports and the matching CSS choice when the app already manages preflight. tailwind-preset v4 is a deprecated shim, not a new setup.

## Next.js and React

The library/showcase repo is not Next.js. Consumer apps still own layout, global CSS, auth, and router. Use framework versions compatible with peer React19/Tailwind4; framework scaffolding is not a script in this repository.

```tsx
import { Button } from '@bpsprovkaltara/design-system/components/ui/button'
import { FormSheet } from '@bpsprovkaltara/design-system/components/ui/form-sheet'

<FormSheet title="Edit aktivitas" trigger={<Button>Edit</Button>}>
  {(close) => <button onClick={close}>Tutup</button>}
</FormSheet>
```

Client boundaries are required for hooks/interactivity; preserveModules keeps the use client directive. Pure utilities can be taken from the utils subpath. Navigation components use asChild/renderLink with router links; do not add Next dependencies to the library. The full adapter table is in consumer-chrome.

## Static HTML/CSS

Browsers do not process @theme/@utility directives on raw tokens.css. Use compiled styles.css from the package or a Tailwind pipeline when processing tokens.css. CSS alone does not make React components live on HTML pages.

```html
<link rel="stylesheet" href="./assets/css/bps-styles.css">
<section class="bg-background text-foreground">Ringkasan</section>
```

bps-styles.css is a copy of compiled styles.css from the chosen library version. Fonts are loaded separately; they are not auto-imported from tokens.

## Laravel Blade and Vite

Blade can use CSS tokens/utilities without React primitives. With Tailwind4, import tailwindcss and package tokens.css, then @source views/js and package dist with paths relative to resources/css. Additional React integration is owned by the app.

```css
@import "tailwindcss";
@import "@bpsprovkaltara/design-system/tokens.css";
@source "../views";
@source "../js";
@source "../../node_modules/@bpsprovkaltara/design-system/dist";
```

Blade layout loads CSS through the app Vite mechanism; self-hosted fonts or opt-in link/CDN are managed by the app, not automatically in tokens.

## Colors and semantic tokens

Three layers: primitive scale → semantic role → shadcn/@theme alias. Components use surface/content/border/brand/feedback/data/chart/map-tier, not navy/amber scale directly.

```css
.panel {
  background: hsl(var(--surface-raised));
  color: hsl(var(--content-primary));
  border: 1px solid hsl(var(--border-default));
}
.notice { background: hsl(var(--feedback-warning-bg)); }
.tint { background: hsl(var(--brand-primary) / .1); }
.paper { background: var(--warm-50); }
```

Values are generally bare HSL, wrapped in hsl() when using var. warm-50/100/200 exceptions are pre-wrapped: var directly, or hsl(var(--warm-50-hsl)) for channels. Do not double-wrap. Semantic primary uses incumbent navy, card warm-100; do not assume both are the old blue/white identity. Chart has ten series tokens; map-tier 0–5 and active. Actual light/.dark values are in tokens.css and DESIGN; do not maintain divergent value table copies.

## Fonts and typography

Fraunces for editorial display; IBM Plex Sans for UI headings, body, controls; IBM Plex Mono for numbers/code. The CSS font stack does not download fonts. Showcase uses link in index.html; production fonts are supplied by consumers (self-host or framework font mechanism); fonts.css is CDN opt-in only.

Typography/numeric utilities follow tokens.css. PageHeader renders h1 with h2 classes. Format numbers with Intl.NumberFormat('id-ID'); use tabular numeric for data. Fallbacks remain readable if CDN is blocked. Do not apply Fraunces to inputs or buttons.

## Layout, shape, and motion

Four-point base scale; normative spacing and radius in DESIGN/tokens.css. Default radius md for button/input, xl for card; do not assume radius-xl matches Tailwind default. Shell sidebar expanded 280px, collapsed 64px, topbar 64px. Semantic background and border separate surfaces before adding shadow.

Source transition tokens use fast/base/slow and motion-duration; reduced-motion lowers animation/transition. Do not add JS motion libraries, per ADR 0002.

## Light and dark

The .dark class switches semantic and compatibility tokens. Consumers manage preference/persistence; ThemeToggle/useTheme are available for app-appropriate patterns. Check color, label/focus, and contrast in both modes. Framework hydration is the app’s responsibility; do not use suppressHydrationWarning as a fix for other mismatches.

## Application patterns

- PageHeader for title/actions; KpiCard/PerformanceCard for metrics.
- AppShell provides desktop toggle and mobile menu; logo/footer/topbar slots belong to consumers.
- DataTable supports loading/error/empty, client-side sorting, client pageSize and controlled server pagination; data fetch stays in the app.
- FilterBar composable uses FilterField search/select/custom or children; DocumentFilterBar preset keeps the legacy domain API.
- FormDialog/FormSheet provide overlay; form validation uses optional peers when needed.
- CommandSearch provides panel and shortcut; the app supplies results/fetch. CommandDialog commandProps can disable cmdk filter for server results.
- Tabs for single-page panels, SectionTabs for sibling routes with pathname/renderLink.
- StatusBadge uses children as text; status is not conveyed by color alone.
- EmptyState/DataStatePanel/PageSkeleton render states with actionable next steps.

Full props contract and export list: API, source declarations, and index.

## Integration checklist

- Package/peer versions match; registry credentials not in Git.
- One CSS entry chosen, dist source correct, no double-preflight.
- Fraunces/IBM Plex fonts loaded or fallback readable.
- Link components use router adapter; server/client boundary correct.
- Keyboard/focus-visible, icon aria-label, form labels, and skip link tested.
- Text contrast targets WCAG AA and light/.dark states tested; id-ID numbers and clear null dash.
- Loading/error/empty/ready and reduced motion tested.
- Auth/notification/search data still from the app, no PII/credential logs.

Dashboard example: [prototype](../ui_kits/dashboard/README.md); prototype is not official production data.