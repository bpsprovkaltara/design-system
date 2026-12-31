---
name: BPS Kaltara
description: Visual tokens of @bpsprovkaltara/design-system so that consumer applications stay within the system.
colors:
  surface-canvas: "hsl(33 20% 97%)"
  surface-raised: "hsl(0 0% 100%)"
  surface-sunken: "hsl(34 29% 94%)"
  surface-inverse: "hsl(215 60% 13%)"
  surface-overlay: "hsl(218 70% 8%)"
  content-primary: "hsl(215 60% 13%)"
  content-secondary: "hsl(215 19% 35%)"
  content-tertiary: "hsl(215 17% 42%)"
  content-disabled: "hsl(213 27% 84%)"
  content-inverse: "hsl(0 0% 100%)"
  content-brand: "hsl(214 52% 20%)"
  content-accent: "hsl(28 87% 35%)"
  border-subtle: "hsl(36 30% 89%)"
  border-default: "hsl(214 32% 91%)"
  border-strong: "hsl(213 27% 84%)"
  border-brand: "hsl(214 52% 20%)"
  border-focus: "hsl(214 52% 20%)"
  brand-primary: "hsl(214 52% 20%)"
  brand-primary-fg: "hsl(0 0% 100%)"
  brand-accent: "hsl(35 93% 54%)"
  brand-accent-fg: "hsl(218 70% 8%)"
  primary-foreground: "hsl(210 40% 98%)"
  card: "hsl(34 29% 94%)"
  feedback-success: "hsl(163 94% 24%)"
  feedback-success-bg: "hsl(152 81% 96%)"
  feedback-warning: "hsl(28 87% 35%)"
  feedback-warning-bg: "hsl(40 100% 97%)"
  feedback-danger: "hsl(0 74% 42%)"
  feedback-danger-bg: "hsl(0 86% 97%)"
  feedback-info: "hsl(214 89% 40%)"
  feedback-info-bg: "hsl(214 100% 96%)"
  data-positive: "hsl(160 84% 39%)"
  data-negative: "hsl(0 72% 51%)"
  data-neutral: "hsl(215 20% 65%)"
  data-warning: "hsl(35 93% 54%)"
  data-highlight: "hsl(38 96% 73%)"
  chart-1: "hsl(196 100% 40%)"
  chart-2: "hsl(35 93% 54%)"
  chart-3: "hsl(160 84% 39%)"
typography:
  display-2xl:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontSize: "4.5rem"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  display-xl:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontSize: "3.5rem"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.018em"
  display:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.008em"
  title-sm:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.005em"
  body-lg:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
  micro:
    fontFamily: "IBM Plex Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.05em"
  mono:
    fontFamily: "IBM Plex Mono, 'JetBrains Mono', 'Cascadia Code', monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  none: "0"
  xs: "0.125rem"
  sm: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
  xl: "0.625rem"
  full: "9999px"
spacing:
  0: "0px"
  0-5: "0.125rem"
  1: "0.25rem"
  1-5: "0.375rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.25rem"
  6: "1.5rem"
  8: "2rem"
  10: "2.5rem"
  12: "3rem"
  16: "4rem"
  20: "5rem"
  24: "6rem"
  inline-xs: "0.5rem"
  inline-sm: "0.75rem"
  inline-md: "1rem"
  inline-lg: "1.5rem"
  stack-xs: "0.5rem"
  stack-sm: "1rem"
  stack-md: "2rem"
  stack-lg: "3rem"
  inset-sm: "0.75rem"
  inset-md: "1rem"
  inset-lg: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.brand-primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.content-primary}"
    rounded: "{rounded.xl}"
    padding: "24px"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.content-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
    height: "36px"
    width: "100%"
  badge:
    backgroundColor: "{colors.brand-primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
---

# Design System: BPS Kaltara

## Identity and character

The incumbent visual form is **Civic Editorial × Data-First Swiss**:
navy–amber, warm surfaces, editorial display type and orderly data layouts.

This file records the visual tokens of `@bpsprovkaltara/design-system` so that consumer applications stay within the system. The values in the frontmatter are light mode (`:root`) after semantic aliases are resolved to HSL channels. The source of those channels is `tokens.css`. The primitive scale is used only to define semantic tokens, not to color components directly.

The package is CSS-first (Tailwind 4). Consumers use the semantic tokens `surface`, `content`, `border`, `brand`, and `feedback`. The `.dark` mode overrides the same semantic tokens; the primitive scale does not change. Interface copy is in formal Bahasa Indonesia, without emoji.

**Key characteristics:**

- Semantic tokens for components; primitives are only definition material.
- Colors are stored as bare HSL channels, used via `hsl(var(--token))`.
- Fraunces for display, IBM Plex Sans for UI, IBM Plex Mono for numbers.
- Restrained radius and six levels of navy-tinted elevation.
- Surface layers (canvas, sunken, raised) come before shadows.

## Visual stack

React, Tailwind CSS 4 CSS-first, shadcn/ui/Radix and CSS motion. Fraunces for editorial display, IBM Plex Sans for the interface and IBM Plex Mono for numbers. The normative source is tokens.css; the colors_and_type.css entry adds preflight. The Vite showcase uses a font link in index.html; the library does not load a CDN by default.

## Color tokens

The consumer palette is the light-mode semantic tokens. The frontmatter is already in `hsl(H S% L%)` form. In CSS, the same values are stored without the `hsl()` wrapper, for example `214 52% 20%`.

### Primary

- **Brand navy** (hsl(214 52% 20%)): `brand-primary`, also `content-brand`, `border-brand`, and `border-focus`. Background of the primary button and the `brand` KPI accent.
- **Text on primary** (hsl(210 40% 98%)): `primary-foreground` (navy-50). This is the text of the default button and badge variants, not pure white.
- **Brand accent white** (hsl(0 0% 100%)): `brand-primary-fg`. Do not use it as the default button text.

### Secondary

- **Accent amber** (hsl(35 93% 54%)): `brand-accent`. Second accent, warning data, the economy chart series, and the active sidebar item and collapse toggle (`sidebar-active`).
- **Amber text** (hsl(28 87% 35%)): `content-accent`. Amber text with sufficient contrast; do not use amber-500 for small text on a light canvas.
- **Text on amber** (hsl(218 70% 8%)): `brand-accent-fg`.

### Neutral

- **Canvas** (hsl(33 20% 97%)): `surface-canvas`. Page background.
- **Raised surface** (hsl(0 0% 100%)): `surface-raised`. White panel. Not the default card background.
- **Card surface** (hsl(34 29% 94%)): `card` and `surface-sunken`. The default card uses `card`; inset areas use `surface-sunken`. Both resolve to warm-100 in light mode.
- **Primary text** (hsl(215 60% 13%)): `content-primary`. Also `surface-inverse`.
- **Secondary text** (hsl(215 19% 35%)): `content-secondary`. Descriptions and captions.
- **Tertiary text** (hsl(215 17% 42%)): `content-tertiary`. Placeholder.
- **Disabled text** (hsl(213 27% 84%)): `content-disabled`.
- **Inverse text** (hsl(0 0% 100%)): `content-inverse`. Text on dark surfaces.
- **Subtle line** (hsl(36 30% 89%)): `border-subtle`. Also the input border (shadcn `--input` and `--border`).
- **Default line** (hsl(214 32% 91%)): `border-default`. Default card.
- **Strong line** (hsl(213 27% 84%)): `border-strong`.
- **Dark layer** (hsl(218 70% 8%)): `surface-overlay`. Modal backdrop.

### Tertiary

- **Chart blue** (hsl(196 100% 40%)): `chart-1`. Population series. Not a button color.
- **Data green** (hsl(160 84% 39%)): `data-positive` and `chart-3`. Agriculture series.
- **Chart amber** (hsl(35 93% 54%)): `chart-2`. Same as the accent amber; its role here is specifically the economy series.

### Feedback

- **Success** (hsl(163 94% 24%)): `feedback-success`, with background `feedback-success-bg` (hsl(152 81% 96%)).
- **Warning** (hsl(28 87% 35%)): `feedback-warning`, with background `feedback-warning-bg` (hsl(40 100% 97%)).
- **Danger** (hsl(0 74% 42%)): `feedback-danger`, with background `feedback-danger-bg` (hsl(0 86% 97%)).
- **Negative data** (hsl(0 72% 51%)): `data-negative`.
- **Information** (hsl(214 89% 40%)): `feedback-info`, with background `feedback-info-bg` (hsl(214 100% 96%)).
- **Neutral data** (hsl(215 20% 65%)): `data-neutral`.
- **Highlight data** (hsl(38 96% 73%)): `data-highlight`.

**The Semantic Token Rule.** Consumer components use `surface-*`, `content-*`, `border-*`, `brand-*`, `feedback-*`, and `data-*`. The primitive scales `navy`, `amber`, `emerald`, `crimson`, `slate`, and `warm` only define those tokens.

**The Bare Channel Rule.** Do not write hex in components. Channels are generally stored bare; usage is `hsl(var(--token))` or Tailwind utilities, including opacity `hsl(var(--token) / 0.9)`. The wrapped warm-50/100/200 use the var directly or the -hsl channel.

The `.dark` mode replaces the semantic tokens (surfaces become dark navy, brand becomes navy-300, feedback becomes lighter steps). Do not copy light values onto dark surfaces.

### Three-layer token contract

The authority for values and theming is `tokens.css`; `colors_and_type.css` is only an all-in-one entry that imports the tokens together with Tailwind preflight. The frontmatter records the values of the extracted reuse tokens, not a new scale.

| Layer | Tokens |
|---|---|
| A primitive | navy, amber, emerald, crimson, slate; warm-50/100/200 |
| B semantic | surface, content, border, brand, feedback, data; chart-1..10; map-tier-0..5 and active |
| C compatibility | background/foreground, card/card-foreground, popover, primary/primary-foreground, secondary, muted, accent, destructive, success/warning/info, border/input/ring; @theme to utilities |

The shadcn aliases physically live in the semantic block. background → surface-canvas; foreground/card-foreground → content-primary; card/muted → warm-100-hsl; popover → surface-raised; primary → brand-primary; primary-foreground → navy-50; secondary → slate-600; muted-foreground → content-secondary; accent → brand-accent; destructive → crimson-600; feedback aliases to feedback; border/input → border-subtle; ring → border-focus. The shadcn radius follows the actual radius-md, not the historical value in the database document. The old button/input-specific tokens have been removed.

**Warm exception.** warm-50/100/200 are already wrapped in hsl: use var(--warm-*) directly. When you need a channel/opacity, use hsl(var(--warm-*-hsl)). Do not use hsl(var(--warm-50)). The .dark mode replaces semantics and aliases in the same source.


### Theme variants

One family, three variants, selected with `data-ds-theme` on `<html>` or a wrapper. Everything above describes `internal`, the default (no attribute). Variants override part of layer B and the layer C aliases in `tokens.css`; the primitive scales, components and API stay the same, and `.dark` combines with `internal` and `teknis`.

| Variant | For | Status |
|---|---|---|
| `internal` | Staff and administrative apps (Kinara, Suaraku, Menara) | Default |
| `teknis` | Data and technical-support apps (Sigura) | Available, light and dark |
| `eksternal` | Public service apps (SEBATIK) | Available, light only |

**Teknis** ("cetak biru") is a green-black technical drawing: a pale canvas, thin rules, square corners and one lime highlight. Put the attribute on `<html>`, because dialogs, popovers and toasts render in `<body>`.

- **Canvas and grid.** Canvas `hsl(90 20% 97%)`, or near black in dark mode. The blueprint grid sits behind `PageHeader` and `.bg-blueprint` only, never behind tables or forms.
- **Primary.** Near black with lime text (`hsl(76 95% 62%)`); lime with black text in dark mode. Sidebar is black in both modes.
- **Accent.** Green `hsl(88 88% 27%)` for focus, links and key data; lime in dark mode. Lime is never text on a light surface.
- **Lines, not shadows.** `--blueprint-line` separates panels; only popovers float. A disabled shadow is `0 0 #0000`, not `none`, because it shares one `box-shadow` with the focus ring.
- **Shape.** Every radius is 0. Only radio, switch, avatar and map points stay round.
- **Registration marks.** `Card variant="surface"` (so also `SectionCard` and `DataTableCard`) carries a "+" at two corners. Use plain `Card` for repeated items.
- **Type.** Archivo 700 for headings and KPI numbers, IBM Plex Sans for text, IBM Plex Mono for codes, identifiers and `.numeric` table cells.
- **Status.** `StatusBadge` is an outlined box. Feedback, data and chart tokens are unchanged, so status reads the same in every app.
- **Segments.** `Tabs`, `SectionTabs` and `ToggleGroup` share one joined shape with a black active segment.
- **Tables.** Dense (36px header, 6px cell padding block) with tabular numbers.
- **Maps.** Use `createMapStyle({ dark })`: a pale, colourless base so only data carries colour, with `mapPalette(dark).status` for points. Do not use grid-cell or relief maps as the default; fine repeating patterns tire the eyes.

**Eksternal** ("portal statistik") joins the internal system with SEBATIK's public portal style. It has no dark mode: the block restates every token `.dark` changes, so it stays light inside a dark page.

- **Blue acts.** `hsl(202 87% 29%)` for buttons, links and focus. `PageHeader` becomes a blue band (`--brand-band`), with an amber primary action.
- **Navy reads.** Text and sidebar keep the internal navy, which ties the variants together.
- **Amber selects.** Only the active item, the selected map area and the main action on the band. Never a data value.
- **Canvas.** Cool grey `hsl(210 22% 96%)`, white cards, radius 8px for controls and 12px for cards.
- **Touch.** Default-size buttons, inputs, selects and toggles are 44px high with 16px input text. `sm` and `xs` keep their size; use them only in dense staff views.
- **Type.** IBM Plex Sans throughout, no Fraunces.
- **Maps.** `--map-tier-1` to `--map-tier-5` run light to dark BPS blue. `--map-tier-0` is missing data; label it, and never show missing as zero.

**The Variant Alias Rule.** A variant block must restate every alias it depends on (`--background`, `--card`, `--radius`, `--shadow-*`, sidebar tokens), because `var()` in a custom property resolves where it is declared. Every token the light variant block overrides must also be overridden in its dark block. `src/tokens.contrast.test.ts` checks both teknis modes and eksternal.

## Typography

**Display font:** Fraunces (fallback Georgia, 'Times New Roman', serif)

**Body font:** IBM Plex Sans (fallback system-ui, -apple-system, sans-serif)

**Mono font:** IBM Plex Mono (fallback JetBrains Mono, Cascadia Code, monospace)

**Character:** Editorial display uses Fraunces. UI, headings, and body use IBM Plex Sans. Tabular numbers use IBM Plex Mono via the `.numeric` class. `fonts.css` is an optional CDN only; production self-hosts fonts.

### Hierarchy

- **Display 2xl** (500, 4.5rem, line-height 1.05, letter-spacing -0.02em): Top of the display scale.
- **Display xl** (500, 3.5rem, line-height 1.08, letter-spacing -0.018em): Large display.
- **Display** (500, 2.5rem, line-height 1.15, letter-spacing -0.015em): Display that still fits on an application page.
- **Headline** (600, 2rem, line-height 1.2, letter-spacing -0.01em): Heading 1. IBM Plex Sans, not Fraunces.
- **Title** (600, 1.5rem, line-height 1.3, letter-spacing -0.008em): Heading 2. `PageHeader` renders `<h1>` with the `.h2` class, so the page title size is title, not headline.
- **Title sm** (600, 1.25rem, line-height 1.35, letter-spacing -0.005em): Heading 3.
- **Body** (400, 1rem, line-height 1.55): Running text. Document base 16px.
- **Body sm** (400, 0.875rem, line-height 1.5): Control text and card descriptions.
- **Button** (500, 0.875rem, line-height 1.5): Button label. Body sm size with medium weight.
- **Label** (600, 0.8125rem, line-height 1.4): Form label (`.label` class).
- **Caption** (500, 0.75rem, line-height 1.4): Badges and small annotations.
- **Micro** (600, 0.6875rem, line-height 1.3, letter-spacing 0.05em): Table headers, uppercase.
- **Mono** (400, 0.875rem, line-height 1.5): Numbers and code. `.numeric` forces tabular-nums and right alignment.

**The Type Role Rule.** Fraunces is not used for buttons, inputs, or tables. IBM Plex Mono is not used for paragraphs. Application headings stay IBM Plex Sans.

## Layout

Base unit 4px. Spacing steps: 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, and 96px, matching the `--space-*` tokens in the frontmatter. Semantic spacing: inline xs–lg (8–24px), stack xs–lg (8–48px), inset sm–lg (12–24px).

Container widths: 640, 768, 1024, 1280, and 1536px. Shell: expanded sidebar 17.5rem (280px), collapsed sidebar 4rem (64px), topbar 4rem (64px). `PageHeader` stacks on narrow screens and becomes a row (title on the left, actions on the right) from 768px, with 12px spacing and 16px bottom padding.

**The Four Point Rule.** Do not invent spacing outside the `--space-*` scale. Existing component padding (button 16px horizontal, card 24px) follows those steps.

### Depth and elevation

Primary depth comes from color layers, not from heavy shadows. The warm canvas, sunken areas, and white surfaces already separate planes. Shadows only lift controls and cards. The `--elevation-*` tokens do not change in `.dark`. The aliases `--shadow-xs` through `--shadow-xl` are replaced in `.dark` with deeper black shadows.

### Shadow vocabulary

- **Elevation 0** (`box-shadow: none`): Resting surfaces that rely only on plane color.
- **Elevation 1** (`box-shadow: 0 1px 2px 0 rgba(8, 28, 52, 0.06)`): Smallest lift. The `surface` card variant uses this.
- **Elevation 2** (`box-shadow: 0 2px 4px 0 rgba(8, 28, 52, 0.06), 0 1px 2px 0 rgba(8, 28, 52, 0.04)`): Primary button at rest.
- **Elevation 3** (`box-shadow: 0 8px 16px -2px rgba(8, 28, 52, 0.08), 0 2px 4px 0 rgba(8, 28, 52, 0.04)`): Primary button on hover.
- **Elevation 4** (`box-shadow: 0 16px 32px -4px rgba(8, 28, 52, 0.12), 0 4px 8px -2px rgba(8, 28, 52, 0.06)`): Higher overlays.
- **Elevation 5** (`box-shadow: 0 24px 48px -6px rgba(8, 28, 52, 0.16), 0 8px 16px -4px rgba(8, 28, 52, 0.08)`): Topmost layer.
- **Shadow sm** (`box-shadow: 0 1px 3px 0 rgba(8, 28, 52, 0.06), 0 1px 2px -1px rgba(8, 28, 52, 0.04)`): Default card. Not a direct alias of elevation 1.

**The Surface Layer Rule.** Do not add new shadows to distinguish cards from the page. Use `surface-canvas`, `surface-sunken`, and `surface-raised` first. The shadows used by components are elevation 0–5 and the `shadow-sm` above.

### Shape

Institutional, small corners. No large corners as the default language.

- `none` (0) for planes that must be flat.
- `xs` (2px) rare.
- `sm` (4px) for legacy badges and chips; the default badge is now a pill (`full`).
- `md` (6px) for buttons and inputs. Same as the shadcn `--radius`.
- `lg` (8px) for lg-size buttons and dialogs.
- `xl` (10px) for the default card. The `rounded-xl` utility follows this token, not Tailwind's default 12px.
- `full` (9999px) for pill badges and avatars.

The `surface` card variant uses `rounded-2xl` (1rem on the Tailwind scale). That is not a package `--radius-*` token.

**The Restrained Radius Rule.** Buttons and inputs stay at 6px. Do not swap the default card to a pill or to zero corners.

## Components

### Button

The primary button is solid, fixed-height, with a medium label. Other variants (outline, tertiary, secondary, ghost, link, destructive, success, danger-outline, nav) are in `buttonVariants`; the normative one in the frontmatter is primary.

- **Shape:** md corners (6px). The lg size goes up to lg (8px).
- **Primary:** `brand-primary` background, `primary-foreground` text, height 36px, horizontal padding 16px, elevation 2 shadow.
- **Hover / Focus:** Hover uses `primary` at 0.9 opacity, elevation 3, and shifts 1px up. Active returns to elevation 1 with no shift. Focus: 2px `border-focus` line with a 2px offset. Disabled: 0.5 opacity.
- **Secondary / Ghost / Tertiary:** Secondary fills with `surface-sunken` with a subtle line. Outline and tertiary are bordered with `border-default` and fill sunken on hover. Ghost is text only, with no border.

### Card

The default card is bordered with `border-default`, background `card` (warm-100, not white), text `content-primary`, xl corners (10px), `shadow-sm` shadow. Header and content have 24px padding; the content removes top padding. The `surface` variant uses Tailwind 2xl corners, a `border-subtle` border, and elevation 1.

- **Corner Style:** xl by default (10px).
- **Background:** `card` token.
- **Shadow Strategy:** `shadow-sm` at rest. Not elevation 2.
- **Border:** `border-default`.
- **Internal Padding:** 24px.

### Input

Height 36px, full width, md corners, padding 4px 12px, transparent background, `border-subtle` border, elevation 1 shadow, body sm text. Placeholder uses `content-tertiary`. Focus is the same as the button: 2px ring-token line, 2px offset. Disabled 0.5 opacity. `aria-invalid` shifts the border to `feedback-danger`.

- **Style:** Subtle line, transparent background, 6px corners.
- **Focus:** 2px `border-focus` ring, 2px offset.
- **Error / Disabled:** Danger border when invalid; 0.5 opacity when disabled.

### Badge

Pill (`rounded-full`), padding 2px 8px, caption at medium weight. Default: primary background and `primary-foreground` text. Hover (`primary` at 0.9) applies only when the badge is rendered as a link. Focus follows the same 2px ring.

- **Style:** Pill, primary background, `primary-foreground` text.
- **State:** Secondary, destructive, outline, ghost, and link variants exist. The default recorded in the frontmatter is primary.

### Page header

Not a manual heading. Flex container, 12px spacing, bottom line using the `--border` token (subtle), 16px bottom padding. At 768px and above, the title and actions align at the bottom edge. The title is an `<h1>` with title typography (`.h2`), color `content-primary`. The description is `text-sm` (0.875rem), color `content-secondary`, 4px top spacing. This component has no hover of its own.

- **Style:** Title row plus description, with an actions slot.
- **Typography:** Title for the page title, not the headline scale.

### KPI card

A card with a numeric value. Without `accent`, the 4px left edge uses `brand-primary`. With `accent` (`brand`, `accent`, `success`, `info`, `warning`), the 4px top bar uses the matching feedback or brand color, and the icon sits in a 28px chip with lg corners. Title: 12px, weight 500, uppercase, 0.05em tracking, color `content-secondary`. Value: IBM Plex Mono, 1.5rem, weight 700, tabular, right-aligned. Description: 12px with 20px line height, `content-secondary`.

- **Corner Style:** Follows the default card (10px).
- **Background:** `card` token.
- **Internal Padding:** Header and content 24px; the KPI header tightens its bottom padding to 8px, and its top padding to 20px under the `accent` bar.

## Motion

Source duration tokens: instant 50ms, fast 120ms, base 200ms, slow 320ms, slower 480ms, with the source CSS easing (ease-out `cubic-bezier(0.16, 1, 0.3, 1)`, in-out `cubic-bezier(0.65, 0, 0.35, 1)`). The `duration-*` utilities set both `transition-duration` and `--tw-duration`, so they also time tw-animate-css enter/exit animations. prefers-reduced-motion in tokens.css reduces animation/transition; verify that interactive implementations still respect the preference. Do not add a JavaScript motion library; [ADR 0002](docs/adr/0002-no-motion-js-dependency.md) is immutable.

`tokens.css` imports `tw-animate-css`, so every consumer of the token file (registry item `bps-tokens` or npm `tokens.css`) gets the `animate-in`/`animate-out` classes the Radix components use. Before this, apps that copied only the tokens had overlays that opened and closed with no motion.

| Tier | Where | Enter | Exit |
|---|---|---|---|
| Micro | button, link, nav item, row hover, input focus, switch, checkbox | `duration-fast` ease-out; buttons `active:scale-[0.98]` | same |
| Small overlay | dropdown, popover, select, tooltip, combobox, command panel | fade + zoom-95 + 2 from the trigger side, `duration-base` | `duration-fast` |
| Dialog | dialog, confirm dialog | overlay fade; content fade + zoom-95, `duration-base` | `duration-fast` |
| Sheet / drawer | sheet, mobile navigation, side panels | slide from the edge, `duration-slow` | `duration-base` |
| Disclosure | accordion, collapsible, sidebar collapse, chevrons | height or width 200–320ms in-out (`animate-accordion-*`, `animate-collapsible-*`) | same |
| Navigation | route change, tab panels | `animate-page-in` (fade + 8px rise, 200ms) on the page wrapper; tab panels fade | none |
| Feedback | toasts, data state panels, bulk action bar, validation | fade (+ small slide) `duration-base` | `duration-fast` |

Animate only opacity and transform/scale for enter and exit. Exits are shorter than enters. No spring or bounce on functional UI. Stagger at most 40ms per item and 6 items. In Tailwind 4, `scale-*`, `translate-*` and `rotate-*` set their own CSS properties, so an explicit transition list must name `scale`/`translate`, not only `transform`. `animate-page-in` uses fill-mode `backwards` so the wrapper keeps no transform after it ends (a leftover transform would become the containing block of `position: fixed` children). Apps add the page wrapper themselves: a Next.js `template.tsx` or a router outlet keyed by pathname.

## Accessibility

Preserve keyboard navigation, semantic HTML, labels, focus-visible/ARIA, SkipLink and reduced motion. Dialog/sheet/command keep an accessible title/description. Status and charts must not rely on color alone. The integration checklist in the guide checks contrast; there is no maintained evidence of a comprehensive formal WCAG audit. Component sizes and tokens are not automatic proof of compliance.

## Anti-references

### Do

- **Do** use semantic tokens in consumer components: `surface`, `content`, `border`, `brand`, `feedback`, and `data`.
- **Do** store colors as bare HSL channels and use `hsl(var(--token))` or Tailwind utilities.
- **Do** import the package CSS exactly once at the root. Tailwind 4 uses `tokens.css` after `@import "tailwindcss"`. Non-Tailwind uses `styles.css`.
- **Do** write UI copy in formal Bahasa Indonesia, without emoji, and format numbers with `Intl.NumberFormat('id-ID')`.
- **Do** rely on the same semantic tokens for light mode and `.dark`.

### Avoid

- **Avoid** hardcoding hex in consumer components.
- **Avoid** using the primitive scales (`navy`, `amber`, `emerald`, `crimson`, `slate`, `warm`) directly in components.
- **Avoid** importing `styles.css` and `tokens.css` together, and do not use `tailwind-preset` for new integrations.
- **Avoid** assuming the card background is white. The `card` token is warm-100; the white one is `surface-raised`.
- **Avoid** assuming the primary button text is `brand-primary-fg`. The default variant uses `primary-foreground`.
- **Avoid** loading `fonts.css` as the default. That file is an optional CDN.

## Usage notes

This section is a guide to **building consumer applications** with the package
`@bpsprovkaltara/design-system` — not how to develop the library itself.
The source of truth for the API is always `src/index.ts` at the tag in use; if
this document differs, follow `src/index.ts`.

### Choose the version first

There are two parallel release tracks. **Decide the version before writing code** — the APIs differ.

| | v3 (LTS) | v4 (latest) |
|---|---|---|
| Tailwind CSS | 3.4 | 4 |
| React | 18 | 19 |
| Node | ≥18 | ≥20 in the consumer application (repo tooling: Node 24, `.node-version`) |
| Theme / styling | preset (`tailwind-preset`) | CSS-first (`import 'styles.css'`) |
| Custom component names | `BpsX` prefix | no prefix |
| dist-tag | `legacy` | `latest` |
| Source branch | `v3` | `main` |

Rule of thumb: a **Tailwind 4 + React 19** application → use **v4**. An older application still on
**Tailwind 3 / React 18** → use **v3**. Migration between versions is **not drop-in** (see Migrating v3 to v4 below).

### Installation (GitHub Packages)

The package is published to **GitHub Packages** (a private registry), not public npm. The consumer
application needs an `.npmrc` that points the `@bpsprovkaltara` scope to that registry plus a
GitHub token with the `read:packages` permission.

`.npmrc` at the root of the consumer application:

```
@bpsprovkaltara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

> Do not commit the token. Set `GITHUB_TOKEN` as an environment variable (or use
> `.npmrc` in the home directory for local development).

Install according to the version:

```bash
# v4 (latest)
pnpm add @bpsprovkaltara/design-system@latest
# atau pin: @^4

# v3 (LTS)
pnpm add @bpsprovkaltara/design-system@legacy
# atau pin: @^3
```

Peer dependencies (install if not already present):

```bash
# v4
pnpm add react@^19 react-dom@^19 tailwindcss@^4
# Form opsional (jika memakai Form + RHF/Zod):
pnpm add react-hook-form zod @hookform/resolvers
# v3
pnpm add react@^18 react-dom@^18 tailwindcss@^3.4
```

Supported subpaths (v4):

| Path | Contents |
|---|---|
| `@bpsprovkaltara/design-system` | Barrel + CSS side effect |
| `.../components/ui/button` (etc.) | A single UI module |
| `.../patterns/empty-state` | Pattern |
| `.../hooks/use-toast` | Hook |
| `.../utils` | `cn` and pure RSC-safe utilities |
| `.../styles.css` / `tokens.css` / `fonts.css` | CSS |

Do not use the old catch-all `@bpsprovkaltara/design-system/button` — use
`.../components/ui/button` or the main entry.

### Styling setup

Non-Tailwind uses the compiled `styles.css` once. Tailwind 4 that already has preflight uses `tokens.css` after `@import "tailwindcss"` plus `@source` pointing to the package dist. Component subpaths do not guarantee CSS side effects; the consumer root must set up the import. Do not import both CSS entries together. Do not use the tailwind-preset shim for new v4 integrations.

Production fonts are provided by the consumer; the Google CDN `fonts.css` is opt-in. The v3 example uses the compatibility preset of the legacy track, not a rule for v4.

### Public API (v4)

Import everything from the main entry point: `import { ... } from '@bpsprovkaltara/design-system'`.

**Utilities**: `cn`

**Primitives (shadcn/ui + Radix)** — Accordion, Alert, Avatar (+`AvatarGroup`), Badge,
Breadcrumb, Button (+`buttonVariants`, type `ButtonProps`), LinkButton (+type `LinkButtonProps`),
Calendar, Carousel (+type `CarouselApi`), Card (+`CardHeader`/`CardContent`/`CardFooter`/`CardTitle`/`CardDescription`),
Checkbox, Collapsible (+`CollapsibleTrigger`/`CollapsibleContent`), Command, Dialog, DropdownMenu, Drawer, DescriptionList, FileUpload (+type `FileUploadProps`), Form
(+`FormField`/`FormItem`/`FormLabel`/`FormControl`/`FormDescription`/`FormMessage`/`useFormField`),
Input, Label, NavigationMenu, Pagination, Popover, Progress, RadioGroup, ScrollArea, Select,
Separator, Sheet, Skeleton, Slider, Spinner (+type `SpinnerProps`), StatusBadge (+`statusBadgeVariants`, type `StatusBadgeProps`), Switch, Table, Tabs, Textarea,
Toggle (+type `ToggleProps`), ToggleGroup (+types), Toast (+`Toaster`), Tooltip.

**Shell and interaction components**: `AppShell`, `AppSidebar`, `FormDialog`, `FormSheet`, `CommandSearch`, `NotificationPopover`, `SidebarAccount`, `ThemeToggle`, `ConfirmDialog`, `DocumentFilterBar`, `TableEmpty`, `TablePagination`. **Patterns**: `SectionCard`, `DataTableCard`, `FilterChips`, `SectionTabs`, `resolveActiveTab`, `PageSkeleton`. **Additional hooks**: `useTheme`, `usePersistedCollapsed`. Actual props and API: [docs/api.md](docs/api.md); client boundary, asChild/renderLink: [docs/consumer-chrome.md](docs/consumer-chrome.md).

**BPS custom components**: `Combobox` (+`ComboboxProps`/`ComboboxOption`), `AppTopbar`,
`ConfirmActionDialog`, `BulkActionBar` (+`actions[]`), `DataStatePanel`, `DataTable`
(+`renderRowActions`, `sortable`, `pageSize`), `DatePicker`, `DateRangePicker`, `FilterBar`
(+`statusOptions`/`unitKerjaOptions`), `FormSection`, `KpiCard`, `PageHeader`,
`PerformanceCard` (+type `PerformanceCardProps`), `ProgressAudit`, `ReviewTimeline`,
`ValidationSummary`, `YearSelect`, `NumberField`, `MapLegend`, `SkipLink`.

**Charts**: `Sparkline`, `BarChart` (+types)

**Stepper**: `Stepper` (+`StepperProps`/`Step`/`StepStatus`)

**Patterns**: `EmptyState` (+type `EmptyStateProps`)

**Hooks**: `useToast`

> In **v3** custom components use the `Bps` prefix (e.g. `BpsDataTable`, `BpsKpiCard`,
> `BpsStatusBadge` where applicable). Check `src/index.ts` at the v3 tag.

### Usage patterns

```tsx
import { Button, KpiCard, StatusBadge } from '@bpsprovkaltara/design-system'

export function Contoh() {
  return (
    <div className="space-y-4">
      <StatusBadge variant="approved">Disetujui</StatusBadge>
      <Button>Simpan</Button>
      <KpiCard title="Responden" value="1.240" helper="+8% bulan ini" />
    </div>
  )
}
```

- **Page header**: use `PageHeader`, do not assemble headings manually.
- **Data table**: `DataTable` supports `renderRowActions`, column sorting (`sortable`), and
  client-side pagination (`pageSize`). For full control, use the `Table` primitive.
- **Form**: `Form` + `react-hook-form` + `zod` (optional peers; resolver via `@hookform/resolvers`).
- **Form container and size**: choose modal, drawer or kelola page, and its width, by
  [docs/form-containers.md](docs/form-containers.md).
- **Workflow status**: `StatusBadge` variant `draft` | `pending` | `revised` | `approved`
  (besides the general variants `default`/`secondary`/`destructive`/`outline`). The component needs
  children as text — `<StatusBadge variant="approved">Disetujui</StatusBadge>`.
- **Empty/loading/error state**: `EmptyState`, `DataStatePanel`, `Skeleton`, `Spinner`.
- **Year / local numbers**: `YearSelect`, `NumberField` (`id-ID` format).

### Migrating v3 to v4

1. Bump peer deps: React 19, Tailwind 4, Node 20.
2. Replace the theme integration: remove `presets: [preset]` from `tailwind.config`, replace it with
   `@import '@bpsprovkaltara/design-system/tokens.css'` after `@import 'tailwindcss'`.
   `styles.css` is only for non-Tailwind consumers — do not import it together with `tokens.css`.
3. **Rename custom component imports**: remove the `Bps` prefix (`BpsDataTable` → `DataTable`,
   `BpsKpiCard` → `KpiCard`, etc.).
4. Adjust the Tailwind 4 utilities that changed (e.g. `outline-none` → `outline-hidden`).
5. Full checklist per framework (Vite, HTML, Laravel): `docs/upgrading.md`.
