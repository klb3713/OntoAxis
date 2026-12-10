# Quiet Desktop Design System

A framework-agnostic, macOS-inspired soft-minimal design system distilled from the open-source Magpie desktop application.

> **Positioning:** this is an independent extraction and adaptation, not an official Magpie package or an Apple design system. The source-derived values are preserved where practical; missing scales and reusable web primitives are explicitly treated as extensions.

## What's included

```text
quiet-desktop-design-system/
├── AGENTS.md                  # shared design instructions for coding agents
├── CLAUDE.md                  # imports AGENTS.md for Claude Code compatibility
├── DESIGN_SYSTEM.md           # principles, tokens, component and interaction specs
├── SOURCE_NOTES.md            # provenance: exact Magpie-derived values vs extensions
├── README.md
├── tokens/
│   └── design-tokens.json     # machine-readable token set
├── styles/
│   ├── tokens.css             # light/dark semantic CSS variables
│   ├── base.css               # typography, reset, focus and accessibility defaults
│   ├── components.css         # framework-neutral component primitives
│   ├── interactions.css       # motion, hover, focus and reduced-motion states
│   └── quiet.css              # single CSS entry point
└── preview/
    └── index.html             # local visual reference; no build step or dependency
```

## Quick start

1. Copy this directory into your repository, for example `docs/quiet-design-system/`.
2. Merge the supplied `AGENTS.md` rules into the repository-root `AGENTS.md`. **Do not overwrite an existing project instruction file.**
3. Keep `CLAUDE.md` at the repository root (or merge its `@AGENTS.md` import into your existing `CLAUDE.md`).
4. Import the stylesheet from your app entry point:

```html
<link rel="stylesheet" href="/path/to/quiet-desktop-design-system/styles/quiet.css">
```

Or from CSS:

```css
@import "./tokens/tokens.css";
@import "./styles/base.css";
@import "./styles/components.css";
@import "./styles/interactions.css";
```

5. Use the `qd-` component classes as a visual baseline. Wrap them in React/Vue/Svelte/native components as appropriate for the existing application. No framework or runtime dependency is required.

## Preview

Open `preview/index.html` directly in a browser. The page includes a light/dark switch and examples of the core shell, navigation, surfaces, rows, controls, status chips, and data table.

## Theme selection

The default follows the operating system. You can override it on the root element:

```html
<html data-theme="light">
<html data-theme="dark">
```

To use a custom accent, override `--qd-accent` and `--qd-accent-soft` in a scoped theme block. Keep the semantic status colors independent from the brand accent.

## Provenance and interpretation

- **Source-faithful:** colors, base font stack, base text sizing, sidebar/header sizing, selected navigation treatment, list/row structure, segmented control geometry, popover/dialog treatments, and selected animation timings that are present in Magpie's source.
- **Extension:** the `qd-` namespacing, normalized spacing scale, generalized button/input/switch/table primitives, responsive behavior beyond values stated in Magpie, and framework-neutral usage guidance.

See [SOURCE_NOTES.md](./SOURCE_NOTES.md) and [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for the exact mapping.

## Source project

- Magpie: <https://github.com/yetone/magpie>
- Main stylesheet: <https://github.com/yetone/magpie/blob/main/internal/gui/assets/app.css>
- Plugin component stylesheet: <https://github.com/yetone/magpie/blob/main/internal/gui/assets/plugins.css>
- Theme bootstrap: <https://github.com/yetone/magpie/blob/main/internal/gui/assets/theme.js>
- Appearance controls: <https://github.com/yetone/magpie/blob/main/internal/gui/assets/appearance.js>

## License note

This package is a design-system extraction and original implementation. It is not copied verbatim from Magpie's stylesheet. Magpie is MIT-licensed; review the upstream license before copying substantial source code or assets. This package includes no Magpie logos, provider logos, icon assets, or copied application source.
