# BPS Kaltara Design System Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Internal application developers at BPS Provinsi Kalimantan Utara use the library; developers and designers browse the showcase to choose components, review tokens, and pick up integration examples.

## Product Purpose

Provides consistent React components, CSS tokens, application patterns and examples for internal applications. The showcase SPA presents an interactive reference built from the same source as the library package.

## Operating Context

The private package `@bpsprovkaltara/design-system` is published to GitHub Packages. The v4/main track uses React 19 and Tailwind 4 with the latest dist-tag; v3/branch v3 uses React 18 and Tailwind 3.4 with legacy. The Vite showcase is deployed through Docker/Traefik; the URL in the configuration is `design.kaltarastats.id`.

## Capabilities and Constraints

shadcn/Radix primitives, BPS composites, lightweight charts, forms, tables, shells, overlays, search, and hooks are exported with types and ESM/CJS/subpaths. Business data, auth, search/notification fetching, framework routing and the backend remain owned by the consumer application. The repo provides no HTTP service or database. Optional form peers are installed only when used. Client directives support RSC consumers; the showcase remains Vite.

## Brand Commitments

Incumbent direction Civic Editorial × Data-First Swiss: BPS Kaltara identity and formal Bahasa Indonesia copy without emoji. Detailed visual identity lives in DESIGN, not as a new direction decision.

## Evidence on Hand

`src/index.ts`, components, hooks, showcase pages, CSS tokens, the `ui_kits/dashboard/` prototype, tests, git tags and CHANGELOG. The prototype uses sample data/visuals; it is not evidence of production statistical data or official maps.

## Product Principles

- The library and the showcase use the same source.
- Consumers control data, routing, authentication and production fonts.
- Exports and types define the usage contract.
- Components preserve keyboard support, semantic HTML, focus and light/dark.

## Accessibility & Inclusion

Bahasa Indonesia and the id-ID number format follow internal usage. Preserve labels, ARIA, keyboard support, skip links and reduced motion; auditing consumer applications is still required.
