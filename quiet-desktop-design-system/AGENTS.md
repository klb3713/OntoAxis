# UI Design Instructions — Quiet Desktop

These rules apply to all user-facing UI in this repository unless a more specific product requirement or platform convention takes precedence.

## Required references

- Read `DESIGN_SYSTEM.md` before building or materially restyling a page.
- Use `tokens/design-tokens.json` as the machine-readable token reference.
- Import `styles/quiet.css` (or map its tokens to the project's existing styling system) instead of inventing a parallel palette.
- `SOURCE_NOTES.md` distinguishes Magpie-derived values from recommended extensions. Do not describe extension values as Magpie's original implementation.

## Visual direction

- Target a calm, macOS-inspired soft-minimal interface: warm-neutral page canvas, clear white/dark surfaces, restrained contrast, quiet borders, modest radii, and compact but readable information hierarchy.
- Keep the page visually quiet. Use surface contrast and whitespace before adding borders, shadows, gradients, or accent fills.
- Do not use neumorphic inset surfaces, large gradients, decorative glass blur, neon accents, thick outlines, or multiple competing accent colors.
- Use blur only for transient overlays (popover/dialog) where it improves separation; ordinary cards and page surfaces remain opaque.
- Preserve real product/provider logos where they carry identity. Use consistent monochrome line icons for generic navigation and actions.

## Tokens and styling

- Use `--qd-*` semantic tokens for color, typography, spacing, radius, shadow, and motion. Do not hardcode hex values in component styles.
- Do not introduce arbitrary one-off spacing, radius, font-size, or shadow values when a token or component primitive already covers the case.
- If a new token is genuinely needed, add it to `tokens/tokens.css`, `tokens/design-tokens.json`, and `DESIGN_SYSTEM.md` together.
- Preserve the distinction between `--qd-text-muted` (supporting copy) and `--qd-control-text` (control labels); do not make small control text too faint.
- Keep status colors semantic (`success`, `warning`, `danger`, `info`) and independent from the brand accent.
- Prefer tabular numerals for metrics, quotas, dates, IDs, and aligned numeric columns.

## Layout and components

- Use a stable app shell: optional sidebar, compact header, scrollable page body, and a centered content measure on wide screens.
- For a desktop-style sidebar, start around 212px; allow it to compact responsively. Do not force a sidebar on mobile when a bottom/tab navigation is more appropriate.
- Prefer a single rounded list surface containing related rows over many nested cards.
- Use cards for independent information groups, not as wrappers around every text block.
- Use a subtle selected row (neutral surface and graphite text) by default. Reserve the accent for primary actions, links, keyboard focus, and meaningful selected states that need stronger emphasis.
- Keep component heights and alignment consistent within a page. Do not let labels, values, and actions jump vertically between rows.
- Avoid horizontal overflow. Truncate secondary metadata before primary labels; wrap long descriptive text and URLs safely.

## Interaction and accessibility

- Every interactive control must have hover, keyboard-focus, pressed, disabled, and (where relevant) loading/error states.
- Use a visible `:focus-visible` ring. Never remove focus indication without providing an equivalent.
- Respect `prefers-reduced-motion`; reduced motion must remove spatial movement and nonessential animation, not only shorten it.
- Use native semantic elements and correct ARIA roles/states. Make controls keyboard-operable and ensure popovers/dialogs have sensible focus handling.
- Never encode meaning by color alone. Pair status colors with text, icon, shape, or another redundant signal.
- Keep text contrast adequate, especially for small labels and metadata. Do not use the faintest token for essential information.
- Support light and dark themes. Explicit theme overrides must beat OS preference.

## Responsive behavior

- Design the narrow layout intentionally; do not merely scale desktop dimensions down.
- Allow multi-column card grids to collapse to one column, toolbar controls to wrap, and data tables to use a deliberate overflow or compact representation.
- Keep touch targets comfortably usable on touch devices even when desktop controls are compact.

## Implementation workflow

1. Inspect the existing app framework, component library, routing, and theme mechanism before changing anything.
2. Reuse the project's current stack. Do not add a new UI framework or dependency solely to reproduce this visual style.
3. Map existing theme variables to `--qd-*` tokens where feasible; avoid maintaining duplicate sources of truth.
4. Build or update shared primitives before applying page-specific styling.
5. Implement the complete state model: empty, loading, populated, error, disabled, hover, focus, and responsive states as applicable.
6. Verify both light and dark themes and at least one narrow viewport. Inspect the rendered UI, not just the source code.
7. Run the project's existing lint, type-check, and tests. Report any visual states that could not be verified.

## Anti-patterns to reject

- A card around every small element, creating a “box inside a box” appearance.
- Heavy drop shadows on ordinary cards.
- Strong borders on every control and container at once.
- Excessive pill-shaped controls; use full pills only for compact chips/status labels or truly pill-like actions.
- Large, low-contrast secondary text that becomes unreadable.
- Randomly mixing icon families, stroke weights, or filled and outlined icon styles.
- Adding motion that does not explain state, hierarchy, or spatial continuity.
