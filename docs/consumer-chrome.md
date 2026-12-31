# Consumer application chrome — what the DS provides vs what stays local

Library contract for consumer apps; introduction history is recorded in
CHANGELOG and release tags. Goal: use the design system maximally without
forcing app domain into the package.

## Already provided by the design system

| Need | Component / pattern | Since |
|---|---|---|
| App layout + **sidebar collapse toggle** + mobile menu | `AppShell` (+ `AppSidebar`, `AppTopbar`) | 4.5 / toggle on `AppShell` since **4.6.0** |
| Card with header (icon, actions, summary) | `SectionCard` | 4.7.0 |
| Table list card + pagination footer | `DataTableCard` | 4.7.0 |
| Link-based filter chips | `FilterChips` (+ `LinkButton` variant `nav`) | 4.7.0 |
| Counted list scope (“Terbuka 14 · Baru 5”) in the toolbar | `FilterChips` items with `count`, `tone`, `onSelect`, in `ListToolbar` `chips` | unreleased |
| Amber active marker and sidebar toggle | `--sidebar-active` default; override only for a different app accent | unreleased |
| Page skeleton `table` / `cards` / `detail` | `PageSkeleton` | 4.7.0 |
| KPI with accent | `KpiCard` + `accent` | 4.7.0 |
| Tooltip on badge | `BadgeTooltip` | 4.7.0 |
| Row “view detail” action | `RowDetailLink` | 4.7.0 |
| Soft card skin | `Card variant="surface"` | 4.7.0 |
| Confirmation overlay | `ConfirmDialog` | 4.5+ |
| Form overlay (dialog / sheet) | `FormDialog`, `FormSheet` | 4.8.0 |
| Sibling-route tabs (not Radix Tabs) | `SectionTabs`, `resolveActiveTab` | 4.8.0 |
| Notification bell (UI only) | `NotificationPopover` | 4.8.0 |
| Topbar search (panel + ⌘K) | `CommandSearch` (+ `CommandGroup`/`CommandItem`) | 4.8.0 |
| Sidebar account menu: role switch, account links, sign-out | `SidebarAccount` (`roles`, `onRoleChange`, `menuItems`, `signOutHref`) | 4.8.0 / menu unreleased |
| Nested menu with branch lines | `AppSidebar` items with `children` (one level) | unreleased |
| Persist sidebar collapse | `usePersistedCollapsed` | 4.8.0 |
| Command palette / search building blocks | `Command` (`inline` \| `dialog`), `CommandDialog`, `Kbd` | 4.7.0 |

**Important:** the sidebar collapse button is **no longer** on `AppSidebar` (breaking
4.6.0). Use `AppShell`; do not reimplement the toggle in the app
unless you assemble your own rail without `AppShell`.

## Stays in the app (reasonable customization)

- Logo, `nav` groups, RBAC, `renderLink` to framework router (Next.js `Link`).
- `collapsed` persistence in `localStorage` (simple pattern; may be copied).
- Role switch and sign-out **logic** — session data, authorization and the role's home route belong to
  the app; the menu itself is `SidebarAccount`. Do not build another role switcher. `onRoleChange`
  must also navigate to the new role's home. Apps with a single role omit `roles`.
- Notification bell & global search — **fetch, DTO, authorization** belong to the app;
  the DS provides the shell (`NotificationPopover`, `CommandSearch`) + primitives
  (`CommandGroup`, `Badge`, …).
- Domain hero (`DetailHero` with role theming), module insights with count-up,
  ECharts charts, `motion` animations — intentionally not lifted (see ADR 0002).

## Quick migration from local Menara fork (4.7+)

If the app still imports local copies with the same names as DS patterns:

| Local (Menara example) | Replace with |
|---|---|
| `presentation/components/ui/section-card` | `SectionCard` |
| `…/data-table-card` | `DataTableCard` |
| `…/filter-chips` | `FilterChips` |
| `…/page-skeleton` | `PageSkeleton` |
| `…/badge-tooltip` | `BadgeTooltip` |
| `…/row-detail-link` | `RowDetailLink` (`asChild` + Next `Link`) |
| `…/stat-card` | `KpiCard` + `accent` |
| `…/form-dialog` / `form-drawer` | `FormDialog` / `FormSheet` |
| `…/section-tabs` | `SectionTabs` (+ `pathname` + `renderLink`) |

Upgrade the dependency to `^4.8.1` (or a version that includes `FilterChips.renderLink`)
first; then swap imports. App wrapper on top of `AppShell` (logo + footer + search)
remains valid — that is composition, not chrome duplication.

## Framework link contract (Next.js / TanStack Router)

The DS **does not** depend on Next.js. Default links are `<a href>`. Consumer
routers must fill the following slots so in-app navigation does not full-reload:

| Component | Slot |
|---|---|
| `AppShell` / `AppSidebar` | `renderLink` |
| `SectionTabs` | `pathname` + `renderLink` |
| `FilterChips` | `renderLink` |
| `RowDetailLink` | `asChild` + framework `Link` element |
| `LinkButton` | `asChild` + framework `Link` element |
| `TablePagination` | `hrefForPage` **and** `renderLink` |

One adapter module per app (do not repeat on every page):

```tsx
// presentation/lib/ds-link.tsx — owned by the app
import Link from 'next/link'
import type { PaginationLinkRenderProps } from '@bpsprovkaltara/design-system'

export function renderNavLink(
  item: { href: string },
  children: React.ReactNode
) {
  return <Link href={item.href}>{children}</Link>
}

export function renderPaginationLink(props: PaginationLinkRenderProps) {
  return <Link {...props} />
}
```

`FormDialog` and `FormSheet` width is set via `className`, not `style` on `html`
or a `width` prop. Use only the sizes in [form containers](form-containers.md).

## New application checklist

- [ ] Tailwind4: `tokens.css` + `@source` to `dist`; non-Tailwind: `styles.css` once
- [ ] Production fonts self-hosted; `fonts.css` CDN opt-in only
- [ ] `AppShell` + `usePersistedCollapsed`; do not assemble your own sidebar toggle
- [ ] Account footer uses the `SidebarAccount` menu; every nav group has a `title` (except a lone first group)
- [ ] If a nav item has `children`, the app's active-item lookup also searches the children
- [ ] Link adapter file (`presentation/lib/ds-link.tsx` or equivalent) exists before the first list page
- [ ] Do not fork `SectionCard` / overlays / pagination / filter chips
- [ ] Do not override `--navy-*` / `--amber-*` without a written decision
- [ ] Do not add parallel overlay CSS (`t-modal`, `t-drawer`, `t-notif`, `t-tabs`)
- [ ] Forms open in the container and size set by [form containers](form-containers.md)
- [ ] Destructive confirmation uses `ConfirmDialog`, not dialog + inline colors
- [ ] Topbar search uses `CommandSearch` (fetch stays in the app)
- [ ] **In-page** tabs use `Tabs`; **sibling route** tabs use `SectionTabs`
- [ ] Local lint fence: forbid raw `RowDetailLink`/`LinkButton`/`TablePagination` (see Menara) and legacy overlay chrome classes (see Suaraku)