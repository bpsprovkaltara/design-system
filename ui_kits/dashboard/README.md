# BPS Kaltara dashboard UI kit

Interactive statistics dashboard prototype, separate from the React 19 library. `index.html` loads React/ReactDOM 18.3.1 and Babel from a CDN plus local JSX components; data, logo and map are examples.

## Features

The home page has four KPIs, a monthly GRDP bar chart, an example SVG map and a table. Population has KPIs, bar charts and a district table; Publications has a list with download actions. Other pages show development states.

## Quick start

Serve this directory with a static HTTP server and open `index.html`. External Babel JSX requires HTTP and CDN access; opening the file directly can trigger browser access restrictions. There is no separate script, package manifest or dependency installation in this directory.

## Commands

Prototype server: operator fills this in — not set yet. Library build, typecheck and tests run from the root as described in [development](../../docs/development.md); they are not automated tests of this prototype.

## Components

| File | Contents |
|---|---|
| [components/Sidebar.jsx](components/Sidebar.jsx) | Sidebar collapse, navigation groups and persistence |
| [components/Topbar.jsx](components/Topbar.jsx) | Breadcrumb, search, notifications and avatar |
| [components/StatCard.jsx](components/StatCard.jsx) | Metric, trend, provisional state and period |
| [components/DataTable.jsx](components/DataTable.jsx) | Sorting, pagination and id-ID numbers |
| [index.html](index.html) | Interactive app and example data |

Local state uses `bps-sidebar-collapsed` and `bps-active-page` in localStorage. Navigation actions display toasts; the simple CSS chart has no external chart library.

## Limits and references

The SVG choropleth is simplified. The BPS text logo and chart are examples that require official assets and data in production. Production map and chart integration is not established; do not describe this prototype as the official implementation.

The [root README](../../README.md) maps [product](../../PRODUCT.md), [design](../../DESIGN.md), [API](../../docs/api.md) and [guide](../../docs/guide.md).
