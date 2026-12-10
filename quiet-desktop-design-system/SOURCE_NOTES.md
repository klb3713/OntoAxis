# Source Notes and Traceability

## Scope

This system is based on a direct source review of the public `yetone/magpie` repository, primarily the embedded desktop GUI stylesheet. It describes the visual approach, not Magpie's full application architecture or all 5,000+ lines of page-specific styling.

Primary files inspected:

- `internal/gui/assets/app.css`
- `internal/gui/assets/index.html`
- `internal/gui/assets/theme.js`
- `internal/gui/assets/appearance.js`
- `internal/gui/assets/fonts.js`
- `internal/gui/assets/plugins.css`
- `go.mod`

## Source-faithful details retained

| Area | Magpie implementation | This package |
|---|---|---|
| Rendering approach | Wails desktop shell; embedded HTML/CSS/JS GUI; not a React/Tailwind component system | Framework-neutral CSS primitives; no claim that Magpie uses these classes |
| Light surface colors | `--bg #f4f4f6`, `--card #fff`, `--card-2 #f9f9fb`, `--pill #f1f1f4`, `--pill-hover #e9e9ee` | Preserved in `tokens.css` and JSON |
| Text/borders | `--fg #1c1c21`, `--fg-2 #4b4b53`, `--muted #85858d`, `--faint #b9b9c2`, `--ctl-fg #63636b`, `--line #e3e3e8`, `--line-2 #ececf0` | Preserved |
| Accent/status | Indigo accent `#4f46e5`; green/red/amber semantic states | Preserved |
| Dark theme | Dedicated dark tokens, not a simple inversion | Preserved |
| Font stack | `-apple-system`, `BlinkMacSystemFont`, `SF Pro Text`, `Segoe UI`, `system-ui`, sans-serif | Preserved as fallback stack |
| Base typography | `13px / 1.4`; code uses a platform monospace stack | Preserved |
| Sidebar | 212px; 184px below 859px; 30px nav rows with 7px radius | Preserved as reference defaults |
| Header | 46px; macOS titlebar-specific 50px treatment | 46px web/desktop baseline; native titlebar integration remains platform-specific |
| Content width | Wide desktop pages are visually capped at about 1200px | Preserved as `--qd-content-max` |
| List | 12px radius; rows 40px high, 48px in desktop window mode; quiet internal dividers | Preserved |
| Segmented control | 2px track padding, 8px track radius, 6px thumb/option radius, 24px option height | Preserved |
| Small text button | 12px text, 3px 7px padding, 6px radius | Preserved as the quiet button primitive |
| Text inputs | 1px line, 7px radius, card background | Preserved |
| Popover | 320px width, 340px max-height, 11px radius, 24px blur, `--shadow`; short fade/scale/translate entrance | Core geometry/effect retained; max dimensions are responsive in this package |
| Dialog | Max 600px default width, 14px radius, card surface, large shadow; scrim uses 0.28 black and 8px blur in supported contexts | Preserved as a reusable dialog baseline |
| Motion | Example nav morph `.32s cubic-bezier(.77, 0, .175, 1)`; small control transitions around `.12s–.24s` | Named motion tokens based on these timings; normalized ease-out is an extension |
| Chart colors | Default 7-color series and a color-blind-safe Okabe–Ito override | Preserved |

## Recommended extensions (not claimed as Magpie source values)

- `qd-` namespacing and semantic token aliases.
- Standardized 4px spacing scale (`4, 8, 12, 16, 20, 24, 32, 40, 48`). Magpie uses varied per-component spacing values rather than exposing a complete global spacing scale.
- Shared generic buttons, inputs, switches, badges, tables, metrics, and empty-state primitives. Magpie implements these in its own application-specific classes; this package generalizes them.
- A consistent radius and type scale where Magpie uses multiple local values.
- Generalized responsive breakpoints and mobile behavior.
- Button variants (`primary`, `secondary`, `quiet`, `destructive`) for projects needing a reusable primitive set.

## Technical interpretation

Magpie's desktop GUI should not be described as “built with React”, “built with Tailwind”, “built with shadcn/ui”, or as an implementation of an official Apple CSS design system. The repository's GUI entry point is HTML and CSS, and the Go module includes Wails v3. The component classes in Magpie are application-specific CSS and JavaScript.

## Upstream references

- [Magpie repository](https://github.com/yetone/magpie)
- [app.css](https://github.com/yetone/magpie/blob/main/internal/gui/assets/app.css)
- [index.html](https://github.com/yetone/magpie/blob/main/internal/gui/assets/index.html)
- [theme.js](https://github.com/yetone/magpie/blob/main/internal/gui/assets/theme.js)
- [appearance.js](https://github.com/yetone/magpie/blob/main/internal/gui/assets/appearance.js)
- [fonts.js](https://github.com/yetone/magpie/blob/main/internal/gui/assets/fonts.js)
- [plugins.css](https://github.com/yetone/magpie/blob/main/internal/gui/assets/plugins.css)

## Coding-agent instruction compatibility

- Codex recognizes `AGENTS.md` as the project instruction file. See [OpenAI Codex AGENTS.md guidance](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- Current Claude Code documentation describes direct `AGENTS.md` loading, and recommends an `@AGENTS.md` import in `CLAUDE.md` when both instruction systems are present or compatibility is needed. See [Claude Code: AGENTS.md](https://code.claude.com/docs/en/memory#agentsmd) and [sharing one file across coding tools](https://code.claude.com/docs/en/memory#share-one-file-with-other-coding-tools).
