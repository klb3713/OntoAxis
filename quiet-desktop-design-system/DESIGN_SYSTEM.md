# Quiet Desktop Design System

## 1. Design intent

Quiet Desktop is a **macOS-inspired soft-minimal system for information-dense desktop and web applications**. It takes its visual cues from Magpie: neutral graphite typography, a cool off-white canvas, opaque white surfaces, hairline dividers, restrained active states, compact controls, and subtle spatial animation.

The interface should feel calm, not empty; precise, not sterile; compact, not cramped. It should make complex data easier to scan without turning every region into a separate raised card.

This is not Neumorphism and not an all-over glassmorphism theme. Ordinary content surfaces are opaque. Translucency and blur are reserved for transient overlays.

## 2. Design principles

1. **One quiet surface system.** Use a small set of background levels and repeat them consistently.
2. **Hierarchy before decoration.** Use typography, spacing, grouping, and alignment before adding shadows or color.
3. **Neutral selection by default.** A selected navigation row or segment is usually graphite text on a light surface, not a saturated brand block.
4. **Hairline separation.** Prefer a 1px low-contrast border or subtle divider over a heavy outline.
5. **Real identity, generic chrome.** Preserve real logos where identity matters; use one consistent line-icon family for generic actions.
6. **Compact, aligned data.** Align values, use tabular numerals, and keep row heights stable.
7. **Motion explains state.** Use short fades and small translations; avoid bounce and ornamental movement.
8. **Light and dark are designed as peers.** Define both palettes intentionally.

## 3. Color tokens

Canonical CSS variables are namespaced with `--qd-`. Magpie source equivalents are listed in parentheses in `SOURCE_NOTES.md`.

### 3.1 Semantic surface and text tokens

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--qd-canvas` | `#f4f4f6` | `#1a1a1e` | Main application/page background |
| `--qd-surface` | `#ffffff` | `#232327` | Cards, lists, primary panels |
| `--qd-surface-raised` | `#f9f9fb` | `#1f1f23` | Nested editor or secondary surface |
| `--qd-control` | `#f1f1f4` | `#2d2d33` | Quiet control, chip, input-like button |
| `--qd-control-hover` | `#e9e9ee` | `#36363d` | Hover surface |
| `--qd-border` | `#e3e3e8` | `#333339` | Main hairline border |
| `--qd-border-subtle` | `#ececf0` | `#2c2c32` | Row dividers and secondary boundaries |
| `--qd-text` | `#1c1c21` | `#ededf1` | Primary text |
| `--qd-text-secondary` | `#4b4b53` | `#b9b9c1` | Secondary but important text |
| `--qd-text-muted` | `#85858d` | `#9c9ca6` | Supporting metadata |
| `--qd-text-faint` | `#b9b9c2` | `#90909a` | Placeholder/decorative metadata only |
| `--qd-control-text` | `#63636b` | `#a1a1aa` | Quiet text on controls |

Do not treat muted and control text as interchangeable. In Magpie, control text is deliberately darker than the generic muted label in light mode.

### 3.2 Accent and state tokens

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--qd-accent` | `#4f46e5` | `#a5b4fc` | Links, primary actions, focus, meaningful emphasis |
| `--qd-accent-soft` | `#eeedfd` | `#2b2c47` | Accent-tinted surface |
| `--qd-accent-foreground` | `#ffffff` | `#14142a` | Text on accent-filled controls |
| `--qd-selection` | `#ecebfb` | `#33345a` | Selected surface when a tinted selection is needed |
| `--qd-success` | `#189a58` | `#6fd99b` | Success state |
| `--qd-success-soft` | `#e4f6ec` | `#1e3a2b` | Success background |
| `--qd-danger` | `#d64545` | `#f28b82` | Error/destructive state |
| `--qd-danger-soft` | `#fbe9e9` | `#45272a` | Error background |
| `--qd-warning` | `#b45309` | `#f2b544` | Warning state |
| `--qd-warning-soft` | `#fbf0df` | `#3f3220` | Warning background |
| `--qd-drift` | `#ce2c31` | `#ff9592` | Out-of-sync/drift state |
| `--qd-drift-soft` | `#feebec` | `#3b1219` | Drift background |

The default navigation mark remains `--qd-text` (graphite/near-white), not the accent. Use a saturated accent only when it carries interaction or meaning.

### 3.3 Data visualization palette

Default series palette:

```text
Light: #4f46e5  #0ea5e9  #10b981  #f59e0b  #ec4899  #8b5cf6  #64748b
Dark:  #a5b4fc  #7dd3fc  #6ee7b7  #fcd34d  #f9a8d4  #c4b5fd  #94a3b8
```

For color-blind mode, use the Okabe–Ito-inspired palette in `tokens.css`. Do not use color alone to communicate series identity or status; add a label, marker shape, line style, or icon.

## 4. Typography

### 4.1 Font stacks

Interface:

```css
-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif
```

Monospace:

```css
ui-monospace, "SF Mono", Menlo, Consolas, monospace
```

Use platform-native fonts where available. Do not ship a custom font merely to imitate the system appearance. For Chinese content, allow the operating system's CJK fallback; only pin a CJK family when the product has a tested typography requirement.

### 4.2 Type roles

| Role | Size / line-height | Weight | Guidance |
|---|---:|---:|---|
| UI body | 13px / 1.4 | 400 | Magpie base |
| Body emphasis | 13px / 1.4 | 500–600 | Names and important row labels |
| Supporting copy | 11.5–12px / 1.45 | 400 | Captions and secondary descriptions |
| Control label | 12–12.5px / 1.2 | 400–500 | Compact controls |
| Section heading | 13–15px / 1.3 | 600–650 | Use sparingly |
| Micro label | 10.5–11px / 1.3 | 500 | Table headings, eyebrow labels; never essential content |
| Code | 11.5–12px | 400 | Paths, identifiers, code values |

These sizes reflect Magpie's compact UI conventions plus a generalized role map. Adjust upward for touch-first or accessibility-focused products. Use `font-variant-numeric: tabular-nums` for metrics, time, IDs, quotas, and aligned numeric columns.

## 5. Spacing and layout

Magpie uses per-component spacing rather than a published universal spacing scale. The following 4px scale is a **recommended extension** for consistency:

| Token | Value |
|---|---:|
| `--qd-space-1` | 4px |
| `--qd-space-2` | 8px |
| `--qd-space-3` | 12px |
| `--qd-space-4` | 16px |
| `--qd-space-5` | 20px |
| `--qd-space-6` | 24px |
| `--qd-space-8` | 32px |
| `--qd-space-10` | 40px |
| `--qd-space-12` | 48px |

### 5.1 App shell

- Desktop sidebar: 212px baseline; compact to 184px at widths below 860px when a sidebar remains useful.
- Header/title strip: 46px baseline. Native macOS titlebar integration may require a 50px titlebar-specific layout; do not imitate native traffic lights in a browser-only app.
- Main content: scroll independently from fixed navigation where the app shell requires it.
- Wide desktop content: cap the main content measure around 1200px and center it rather than stretching dense controls edge-to-edge.
- Page inset: 12px in compact/web layout, 16px in desktop-window layout.
- Mobile: reconsider the navigation pattern instead of squeezing a 212px sidebar into a narrow viewport.

### 5.2 Surface grouping

Prefer one list surface containing related rows. Use independent cards only for conceptually distinct groups such as an overview metric, a chart, or a separate configuration section. Avoid a card inside a card unless the inner area has a real interaction or hierarchy of its own.

## 6. Shape, border, and shadow

| Component | Radius | Border/shadow treatment |
|---|---:|---|
| Sidebar item | 7px | Selected neutral surface; no heavy outline |
| Segmented-control track | 8px | Quiet/transparent track |
| Segmented thumb/option | 6px | White/dark thumb with very subtle edge |
| Input / field | 6–7px | 1px hairline or quiet control fill |
| List container | 12px | 1px `--qd-border`, clip inner rows |
| Standard card | 12–14px | 1px `--qd-border`; no resting drop shadow by default |
| Popover | 11px | Floating shadow, subtle backdrop blur |
| Dialog | 14px | Stronger elevation shadow and scrim |
| Compact chip | 5–999px | Small radius for labels; full pill only where the shape helps recognition |

Use shadows to establish elevation, not decoration. Cards usually rely on surface contrast and hairline borders. Popovers and dialogs may use more pronounced shadows because they float above the page.

## 7. Component specifications

The reference CSS classes live in `styles/components.css`. Treat these as visual primitives; implement their behavior in the project's existing framework.

### 7.1 Sidebar navigation

- Fixed vertical rail on desktop; approximately 212px wide.
- Neutral canvas background with a subtle right divider.
- Group labels are small, muted, and letter-spaced.
- Navigation rows are approximately 30px high, 7px radius, 8px horizontal padding, and 9px icon/text gap.
- Default row: secondary text and muted icon.
- Hover: light control surface and stronger text.
- Selected: card surface, primary text, medium weight, and a very subtle edge/shadow. Avoid a saturated rectangle by default.
- When animating selection, move a single shared highlight surface between rows rather than painting independent hover fills on every row.

### 7.2 Header / toolbar

- 46px height baseline; 8px item gap; horizontal padding around 14px.
- Brand and navigation should not compete for attention.
- Icon buttons are approximately 26px square with 7px radius; hover uses `--qd-control`.
- Use 2px focus outline with 1px offset.
- When width becomes constrained, progressively hide low-priority labels or allow tabs to scroll/wrap; do not overlap controls.

### 7.3 Segmented control

- Track: 2px padding, 8px radius.
- Thumb: 6px radius, surface color, subtle shadow/edge.
- Options: approximately 24px high, 12px horizontal padding, 12–12.5px text.
- Selected option uses graphite/primary text. The thumb supplies the selected background.
- Provide a keyboard-operable selection model and expose the active state semantically.

### 7.4 List and row

- Container: surface background, 1px border, 12px radius, overflow clipped.
- Row: 40px minimum height; use 48px for larger desktop-window density. Horizontal padding 11–14px.
- Divide adjacent rows with `--qd-border-subtle` rather than separate rounded cards.
- Align multi-line row icons to the first line, not the vertical center of the entire text block.
- Primary label: medium weight. Secondary line: muted and smaller, but still readable.
- Use tabular numerals for trailing values and stable action alignment.

### 7.5 Cards and panels

- Use 12–14px radius, 1px hairline border, and 12–18px internal padding.
- A card groups one information concept. Do not wrap every row or paragraph in its own card.
- Keep a card opaque; avoid backdrop blur and large shadows on normal content surfaces.
- A hoverable card may darken its border slightly and add a minimal hover shadow. Do not lift every card by default.

### 7.6 Buttons

- `primary`: accent background, contrasting text, reserved for the main action.
- `secondary`: neutral surface with hairline border.
- `quiet`: transparent or control-surface hover; use for low-emphasis actions.
- `text`: text-only compact action, usually used for inline secondary commands.
- `destructive`: semantic danger treatment; do not use red for routine navigation.
- Button heights should be consistent by context: 26–30px compact; 34–38px standard; 40–44px touch-oriented. The compact Magpie controls are intentionally small; extend target size when required.

### 7.7 Inputs and selectors

- Text fields use surface background, 1px hairline border, 6–7px radius.
- Compact selector fields may use the quiet control fill and 25px height.
- Focus uses accent outline/ring; never rely only on a background shift.
- Placeholder is faint; entered text is primary.
- Avoid browser-default inset bevels.

### 7.8 Switches, checkboxes, and radio controls

- Keep the control compact and geometrically consistent with the rest of the UI.
- A switch track uses neutral background when off and accent or a restrained selected surface when on; the thumb remains clearly distinguishable.
- Expose checked state to assistive technology and support keyboard toggling.
- Do not build a switch from a decorative div without role, state, and keyboard behavior.

### 7.9 Chips and badges

- Use small, compact labels for status, metadata, counts, and categories.
- Default chips are neutral; tinted status chips use the semantic state tokens.
- Keep labels short and avoid using badges as section headings or large promotional callouts.

### 7.10 Popovers and menus

- Popovers float above content and may use a translucent surface with approximately 24px backdrop blur.
- Reference geometry: 320px width, up to 340px high, 11px radius.
- Use a soft but visible elevation shadow. Keep menu items compact and aligned.
- Open from the triggering control with a small fade and scale/translate. Close quickly; avoid spring bounce.
- Keep keyboard focus inside modal dialogs; for lightweight popovers, provide predictable keyboard navigation and Escape dismissal.

### 7.11 Dialogs

- Scrim: restrained black overlay; optional 8px background blur where platform performance permits.
- Dialog: max width around 600px, 14px radius, surface background, clear elevation shadow.
- Keep header/footer stable while long content scrolls internally.
- On narrow screens, use viewport-safe padding and allow the dialog to fill more of the available width.

### 7.12 Tables and data display

- Use a single bordered surface with subtle row dividers.
- Column headings are small and muted; values are primary and aligned consistently.
- Right-align numeric columns where comparison matters; use tabular numerals.
- Use compact metadata and avoid excess vertical padding.
- On small screens, choose a deliberate horizontal scroll, column priority reduction, or stacked-row presentation.

### 7.13 Metrics and charts

- Make the metric value the strongest typographic element; label and comparison copy remain secondary.
- Keep chart chrome minimal: no heavy plot border, muted grid lines, and a controlled series palette.
- Preserve series identity across screens and light/dark themes.
- Add labels or shapes so color is never the only identifier.

### 7.14 Empty, loading, and error states

- Empty state: short explanation, optional low-emphasis icon, one clear next action.
- Loading: prefer a restrained skeleton or small spinner; do not animate large regions continuously.
- Error: communicate the failure in plain language, show the affected action/context, and offer a recovery path. Use semantic danger color with text or icon.

## 8. Interaction specifications

### 8.1 State matrix

| State | Expected treatment |
|---|---|
| Default | Neutral, quiet surface |
| Hover | Slightly stronger text or one-step darker surface |
| Focus-visible | 2px accent ring, 1px offset; clearly visible in both themes |
| Pressed | Small color shift or scale to about 0.97–0.98 for compact controls; do not animate every click |
| Selected | Neutral highlighted surface and graphite text by default; accent only when the selection has strong product meaning |
| Disabled | Reduced emphasis and no hover/active response; preserve readable text |
| Loading | Stable geometry; show a small progress cue and prevent accidental double submission |
| Error | Semantic danger text/icon plus actionable recovery |
| Success | Semantic success text/icon; avoid relying on a green dot alone |

### 8.2 Timing and easing

- Hover/color transitions: approximately 120–160ms.
- Selection movement: approximately 220–240ms.
- Page entrance: approximately 220–240ms, small opacity + 4–5px vertical translation.
- Shared navigation morph: Magpie uses about 320ms with `cubic-bezier(.77, 0, .175, 1)`.
- Popover entrance: about 140ms fade + 240ms scale/translate; exit about 150ms.
- Avoid bounce and exaggerated scale. Keep motion tied to a cause (selection, opening, closing, expanding).

### 8.3 Reduced motion

When `prefers-reduced-motion: reduce` is enabled:

- Remove spatial translations, scaling, spring-like movement, and staggered row choreography.
- Keep essential state changes immediate or use a short opacity-only transition.
- Disable decorative loops and spinners where their motion is not needed to communicate an active process.

## 9. Accessibility and localization

- Maintain readable contrast for text and interactive components; muted/faint colors are not for essential text.
- Provide semantic HTML and accessible names for icon-only controls.
- Preserve keyboard focus visibility and predictable focus order.
- Never encode errors, warnings, or chart categories using color alone.
- Allow labels to expand for translated strings; avoid fixed widths that clip text.
- Use system font fallback and test CJK text, numerals, and mixed-script labels.
- Respect text scaling. Layouts should reflow rather than clip when font size grows.

## 10. Responsive rules

- Desktop: persistent sidebar, compact header, centered main content.
- Medium widths: compact sidebar, reduce secondary metadata, allow toolbars to wrap.
- Mobile: use a bottom navigation or drawer where appropriate; make controls touch-sized; stack cards; allow table overflow intentionally.
- Use CSS Grid `minmax(0, 1fr)` and `min-width: 0` for shrinkable content. Truncate metadata instead of letting one long identifier push the page wider.

## 11. Implementation checklist

Before considering a UI task complete, confirm:

- [ ] Tokens are used instead of scattered literal colors and dimensions.
- [ ] Light and dark themes are both implemented and checked.
- [ ] Sidebar, header, and content alignment are consistent.
- [ ] Lists use grouped surfaces and subtle dividers rather than nested cards.
- [ ] Hover, pressed, selected, focus, disabled, loading, error, and empty states exist where relevant.
- [ ] Reduced-motion mode is respected.
- [ ] Keyboard and screen-reader behavior are reasonable.
- [ ] Narrow layouts do not overlap or overflow unexpectedly.
- [ ] No unnecessary new UI dependency was introduced.
- [ ] The rendered UI was inspected at desktop and narrow viewport sizes.
