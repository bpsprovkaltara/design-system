# BPS Kaltara library API

## Summary

The private React library exposes the public API defined in `src/index.ts` and `package.json#exports`. The installed version's declarations and source define actual props. HTTP authentication and health endpoints are not library contracts.

| Entry/subpath | Contents |
|---|---|
| root | `dist/index.js` ESM, `index.cjs` CJS, `index.d.ts` types; barrel includes all-in-one CSS |
| `components/ui/*` | UI modules with ESM, CJS and types |
| `patterns/*` | Pattern modules with ESM, CJS and types |
| `hooks/*` | Hooks with ESM, CJS and types |
| `utils` | cn and pure RSC-safe utilities |
| `styles.css` | Compiled CSS with preflight |
| `tokens.css` | Source tokens/utilities without preflight |
| `fonts.css` | Google Fonts CDN opt-in |
| `tailwind-preset` | Deprecated empty shim |
| `package.json` | Package metadata |

Subpath imports do not guarantee CSS. Import CSS once: use styles.css without Tailwind, or tokens.css after @import tailwindcss and @source for the package dist with Tailwind 4. Do not import both CSS entries. Consumers provide production fonts.

Required peers are React/ReactDOM >=19 and Tailwind >=4. Form has optional peers react-hook-form ^7, zod ^4 and @hookform/resolvers ^5; consumers not using Form need not install them. See registry setup in the [README](../README.md#quick-start).

## Primitives and exports

The barrel exports these primitives and their subcomponents: Accordion, Alert, Avatar/AvatarGroup, Badge/BadgeTooltip, Breadcrumb, Button/buttonVariants/LinkButton, Calendar, Carousel, Card/cardVariants, Checkbox/CheckboxInput, Collapsible/CollapsibleTrigger/CollapsibleContent, Command/CommandDialog/Kbd, Dialog, DropdownMenu, Drawer, DescriptionList, FileUpload, Form/useFormField, Input, Label, NavigationMenu, Pagination, Popover, Progress, RadioGroup, ScrollArea, Select/SelectInput, Separator, Sheet, Skeleton, Slider, Spinner, StatusBadge, Switch, Table, Tabs, Textarea, Toggle/ToggleGroup, Toast/Toaster, Tooltip.

This repository owns the source and includes local extensions, so the API does not necessarily match upstream shadcn documentation. Explicitly exported props and types are listed in `src/index.ts`; build:lib produces declarations.

## Components and principal props

| Component | Principal contract |
|---|---|
| AppShell | Required groups and children; activeId; collapsed/defaultCollapsed/onCollapsedChange; onNavigate/renderLink; logo/collapsedLogo; sidebarFooter/mobileSidebarFooter; desktopBreakpoint md/lg; topbarStart/topbarEnd/appTitle; className/mainClassName |
| AppSidebar/AppTopbar | Chrome primitives for shell composition; the consumer adapter controls routing. `AppSidebarNavItem.children` (one level) turns an item into a disclosure toggle that opens when `activeId` is one of its children; put the module overview as the first child. The collapsed rail shows children in a menu beside the icon |
| FormSheet | title and children required; description, trigger, open/onOpenChange, footer, className, side right/left (default right). children/footer may be functions receiving close; width is set by className, without a dedicated style prop |
| FormDialog | Dialog-based form overlay; see FormDialogProps. Controlled/uncontrolled; children may be a function receiving `close()`; no footer slot, which is only in FormSheet |
| CommandSearch | value/defaultValue/onValueChange; open/onOpenChange; placeholder/label; loading/loadingLabel/emptyLabel; enableShortcut default true (Ctrl/⌘K); children with search results; className/panelClassName/inputClassName |
| DataStatePanel | loading/error/empty/ready state; title/description/onRetry/children. ready renders children; fetching stays in the app |
| FilterBar | filters: FilterField[] or children; onReset/resetLabel, onSubmit with submitLabel/submitDisabled for an explicit submit button, columns 2/3/4, aria-label, variant default/surface. FilterField search/select/custom; legacy keyword/status/unitKerja API is deprecated |
| DocumentFilterBar | Compatibility domain preset: value/onChange/onReset and status/unit options |
| SectionTabs | tabs, label and pathname required; renderLink/className. SectionTab href/label/matchPrefixes; resolveActiveTab selects the longest prefix. This navigates sibling routes; use Tabs for panels within a page |
| NotificationPopover/SidebarAccount | Notification/account presentation and slots; data, auth and unread persistence remain in the app |
| ThemeToggle/useTheme | Consumer theme preference; ThemeMode/ThemeToggleProps types |
| ConfirmDialog/ConfirmActionDialog | Generic/compatibility confirmation; see their respective types |
| BulkActionBar | Generic selection and actions from BulkActionBarProps/BulkAction |
| FormSection/ValidationSummary | Form section/summary composition |
| PageHeader/KpiCard/PerformanceCard | Heading/metric; KpiAccent and PerformanceCardProps available |
| ProgressAudit/ReviewTimeline | Audit/timeline presentation from consumer input |
| DatePicker/DateInput/DateRangePicker | Date and input adapter |
| YearSelect/NumberField | Descending years and id-ID number formatting; NumberField may show units |
| MapLegend/SkipLink | Map-tier scale; skip link defaults to main-content |
| TableEmpty/TablePagination | Separate table state and pagination controls |
| RowDetailLink | Row detail link; asChild adapter for framework links |
| Sparkline/BarChart | Lightweight charts from data props, item types exported |
| Stepper | Step/StepStatus, onStepClick and stepErrors for workflows |

`StatusBadge` accepts text children and default/secondary/destructive/outline/draft/pending/revised/approved variants; default is used when unspecified. `Combobox` accepts options value/label, value/onChange, placeholder/searchPlaceholder/emptyText and className/disabled; pressing an active option again may clear the value.

`PerformanceCard`: title/value required; unit, target, delta (value/direction/period), trend, icon, variant default/glass/backdrop-blur/gradient, loading and className. Numeric values use id-ID. `FileUpload` wraps a native file input; validation and server upload remain in the app. `maxSize` limits each file in bytes. `onReject` receives rejected files with reasons (`type`, `size`, or `count`).

## DataTable

`DataTable<T extends Record<string, unknown>>` requires data and columns. Columns use key/label/getValue/render/sortable. Optional row actions use renderRowActions(row,index) and actionsLabel; getRowKey supplies a stable key. Client-side sorting uses column values and Indonesian/numeric locale for text.

`pageSize` without `pagination` enables client-side pagination. `pagination: { page, pageSize, total, onPageChange }` enables controlled/server pagination; page is zero-based and the app supplies fetch and total. loading/loadingLabel; error/errorTitle/errorDescription/onRetry; and emptyTitle/emptyDescription/emptyAction control states. There is no column visibility toggle; the Table primitive gives full markup control.

```tsx
import { DataTable } from '@bpsprovkaltara/design-system'

<DataTable
  data={rows}
  columns={[{ key: 'nama', label: 'Nama', sortable: true }]}
  getRowKey={(row) => String(row.id)}
  pagination={{ page, pageSize: 20, total, onPageChange: setPage }}
  loading={loading}
  error={error}
  onRetry={refetch}
/>
```

## Patterns and hooks

Patterns include EmptyState, SectionCard, DataTableCard, ListToolbar, FilterChips, SectionTabs/resolveActiveTab and PageSkeleton with props/types. EmptyState requires title; illustration accepts empty/search/error or ReactNode, plus description, action/secondaryAction, compact and className. FilterChips items are links (`href`, with optional `renderLink`; the app determines navigation) or buttons (`onSelect`, exposed with `aria-pressed`). Each item may carry `count` (id-ID format; `null` renders “–” while loading, omit it for no count) and `tone` (dot color as a bare HSL token value, as in StatusBadge). A row with counts or buttons uses the `ghost` variant for inactive chips; pass it to ListToolbar `chips` with `className="flex-nowrap"` instead of building stat cards above the table. ListToolbar is the filter card placed above DataTableCard: optional `chips` (scrolls horizontally), `search` (`label`, `onSubmit` with the trimmed value), `filters` (popover content; the Filter button appears only when set), `activeFilters` (removable badges, counted on the Filter button), `onReset`, `summary` and `actions`. It holds no URL state; the app applies filters. DataTableCard hides its footer strip when the footer renders nothing.

Hooks include useToast (mount Toaster in the tree) and usePersistedCollapsed; useTheme is exported from theme-toggle. `cn` combines clsx and tailwind-merge.

## Client boundaries and navigation

The use client directive is preserved per module via preserveModules. Hooks and interactions require a consumer client boundary in RSC; import pure utils or subpaths as needed. Do not assume every barrel export is server-safe.

Framework navigation uses asChild/renderLink (AppShell/AppSidebar, SectionTabs, FilterChips, TablePagination and related primitives); the library has no Next.js dependency. `CommandDialog` provides accessible title/description and commandProps (for example shouldFilter false for server search). Preserve focus, labels and semantic HTML.

## References

- [Architecture](architecture.md), [DESIGN](../DESIGN.md), [consumer chrome](consumer-chrome.md), [guide](guide.md), [upgrading](upgrading.md).
- [Public barrel](../src/index.ts), [manifest exports](../package.json), [library build](../vite.lib.config.ts).
