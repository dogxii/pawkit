---
name: pawkit
description: Build UI with PawKit (https://ui.dogxi.me), Dogxi's quiet, soft, tactile component kit. React via @pawkit/ui or the shadcn registry (Tailwind v4 + Radix); any other stack via @pawkit/elements (CSS classes + custom elements). Use when the project has PawKit (@pawkit/ui, @pawkit/elements, styles/pawkit.css, components/ui from ui.dogxi.me) or when the user asks for PawKit or Dogxi-style UI.
---

# PawKit

## Setup

React: needs React 19 + Tailwind CSS v4, two ways in (npm or shadcn); pick one per project. No React (Astro, plain HTML, Vue…): `@pawkit/elements`.

### npm (default)

```bash
npm i @pawkit/ui
```

```css
@import "tailwindcss";
@import "@pawkit/ui/styles.css";
```

```tsx
import { Button, Switch, toast, Toaster } from "@pawkit/ui";
```

### shadcn (copy the source in, edit freely)

Register the namespace once in `components.json`:

```json
{
  "registries": {
    "@pawkit": "https://ui.dogxi.me/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @pawkit/theme @pawkit/button
```

```css
@import "tailwindcss";
@import "./styles/pawkit.css";
```

Components land in `components/ui/` and import from `@/components/ui/<name>`.

### No React: @pawkit/elements

Same tokens and feel as plain CSS classes plus light-DOM custom elements (~4 KB JS gzipped).

```bash
npm i @pawkit/elements
```

```css
@import "tailwindcss";
@import "@pawkit/elements/tailwind.css"; /* or, without Tailwind: <link rel="stylesheet" href=".../@pawkit/elements/pawkit.css"> */
```

```html
<script type="module">import "@pawkit/elements";</script>

<button class="pk-button" data-variant="primary">Save</button>  <!-- variants: primary secondary solid surface ghost danger; data-size: sm lg icon icon-sm -->
<div class="pk-card">…</div>  <div class="pk-list"><a class="pk-list-item" href="…">Row</a></div>
<input class="pk-input">  <input type="checkbox" role="switch" class="pk-switch">  <input type="checkbox" class="pk-checkbox">  <kbd class="pk-kbd">⌘K</kbd>  <img class="pk-avatar">

<pk-segmented><button data-active>Day</button><button>Week</button></pk-segmented>   <!-- links: aria-current; data-variant="line"; role="tablist" + aria-controls -->
<pk-fluid><a href="/a">A</a><a href="/b">B</a></pk-fluid>                             <!-- gliding hover highlight -->

<button commandfor="d" command="show-modal">Open</button>
<dialog id="d" class="pk-dialog" closedby="any"><h2 class="pk-dialog-title">Hi</h2></dialog>
<button popovertarget="p">More</button><div id="p" popover class="pk-popover">…</div>
<button aria-label="Search" data-tooltip="Search">…</button>
```

```js
import { toast } from "@pawkit/elements";
toast.success("Copied", { description: "…" });
```

Write standard HTML (dialog, popover, commandfor, closedby); PawKit fills the gaps in older browsers.

Every component has a Markdown page with usage and full source: `https://ui.dogxi.me/docs/<name>.md`.

## Working with PawKit

- Before using a component, fetch its page (`https://ui.dogxi.me/docs/<name>.md`): it has a usage example and the full source, so you know the real props.
- Find out which way the project uses PawKit: `@pawkit/elements` in package.json → framework-free HTML with `pk-*` classes and elements (see "No React" above); `@pawkit/ui` in package.json → import from `@pawkit/ui`; PawKit files in `components/ui/` → import from `@/components/ui/<name>` and add missing ones with `npx shadcn@latest add @pawkit/<name>`. Don't mix the two in one project.
- Prefer an existing PawKit component over writing your own.
- With shadcn the code is the user's: adjust it in place when needed. With npm, customize through props, `className` and the CSS variables (`--pk-accent`, `--pk-radius`).
- Use token classes (`bg-surface`, `text-fg-2`, `shadow-card`, `ease-spring`...), never raw hex colors or arbitrary grays.

## Components

- [Theme](https://ui.dogxi.me/docs/theme.md) `@pawkit/theme`: Design tokens: grays, a single accent, shadows, radii and a spring curve.
- [cn](https://ui.dogxi.me/docs/utils.md) `@pawkit/utils`: A tiny helper for merging classNames.
- [Sounds](https://ui.dogxi.me/docs/sounds.md) `@pawkit/sounds`: UI sounds synthesized live with WebAudio — no audio files. Off by default.
- [Button](https://ui.dogxi.me/docs/button.md) `@pawkit/button`: A button that gives a little squish when pressed. Its width doesn’t jump while loading.
- [Switch](https://ui.dogxi.me/docs/switch.md) `@pawkit/switch`: An iOS-style switch. The thumb stretches while you hold it.
- [Checkbox](https://ui.dogxi.me/docs/checkbox.md) `@pawkit/checkbox`: A soft, borderless checkbox that squishes on press and pops the check in.
- [Segmented Control](https://ui.dogxi.me/docs/segmented-control.md) `@pawkit/segmented-control`: A segmented control whose indicator pill glides smoothly to your choice.
- [Stepper](https://ui.dogxi.me/docs/stepper.md) `@pawkit/stepper`: Digits roll in place as you press. Hold to repeat, faster and faster.
- [Slider](https://ui.dogxi.me/docs/slider.md) `@pawkit/slider`: A slightly thicker track; the thumb grows a touch while you drag.
- [Input](https://ui.dogxi.me/docs/input.md) `@pawkit/input`: A filled, borderless input, an auto-growing textarea, and a search field with a shortcut hint.
- [Select](https://ui.dogxi.me/docs/select.md) `@pawkit/select`: A filled, borderless select trigger with a floating menu that springs open.
- [Card](https://ui.dogxi.me/docs/card.md) `@pawkit/card`: A quiet surface, layered with a shadow and one step of gray instead of a border.
- [List](https://ui.dogxi.me/docs/list.md) `@pawkit/list`: A grouped list like iOS Settings. Separators start after the icon.
- [Tooltip](https://ui.dogxi.me/docs/tooltip.md) `@pawkit/tooltip`: Waits the first time, then shows instantly — like a native toolbar.
- [Fluid Hover](https://ui.dogxi.me/docs/fluid-hover.md) `@pawkit/fluid-hover`: One highlight glides with the pointer instead of flickering between items.
- [Rolling Number](https://ui.dogxi.me/docs/rolling-number.md) `@pawkit/rolling-number`: Each digit sits on its own vertical 0–9 reel — only the digits that changed roll into place.
- [Dropzone](https://ui.dogxi.me/docs/dropzone.md) `@pawkit/dropzone`: Upload progress isn’t a bar — the photo sharpens from top to bottom.
- [Toast](https://ui.dogxi.me/docs/toast.md) `@pawkit/toast`: Notifications stacked at the bottom. Hover or focus to fan out and pause; swipe, click, or Esc to dismiss. Optional action button.
- [Tuner](https://ui.dogxi.me/docs/tuner.md) `@pawkit/tuner`: A live tweak panel. Drag numbers horizontally to scrub; hold Shift for ×10.
- [Kbd](https://ui.dogxi.me/docs/kbd.md) `@pawkit/kbd`: A keyboard shortcut cap.
- [Pixel Pup](https://ui.dogxi.me/docs/pixel-pup.md) `@pawkit/pixel-pup`: A pixel pup (or cat) that sits quietly in the corner. It wags when you come close and dozes off when ignored. Pet it, drag it, recolor it.
- [Juicy Button](https://ui.dogxi.me/docs/juicy-button.md) `@pawkit/juicy-button`: A tactile game-UI button: thick edge, glossy highlight, lifts on hover, sinks all the way on press.
- [Tabs](https://ui.dogxi.me/docs/tabs.md) `@pawkit/tabs`: The indicator glides to the active tab. Underline or pill style.
- [Avatar](https://ui.dogxi.me/docs/avatar.md) `@pawkit/avatar`: Falls back to tinted initials (the last character for Chinese names). Stacks into a group.
- [Empty State](https://ui.dogxi.me/docs/empty-state.md) `@pawkit/empty-state`: Empty-state art is a tiny wireframe of the real UI, not clip art.
- [Popover](https://ui.dogxi.me/docs/popover.md) `@pawkit/popover`: A floating panel that springs out from its trigger.
- [Menu](https://ui.dogxi.me/docs/menu.md) `@pawkit/menu`: A dropdown menu with shortcuts, checkmarks and submenus. Grouped by space, not heavy lines.
- [Dialog](https://ui.dogxi.me/docs/dialog.md) `@pawkit/dialog`: A dialog that springs in over a softly blurred backdrop.
- [Sheet](https://ui.dogxi.me/docs/sheet.md) `@pawkit/sheet`: A panel that slides in from the right, or rises from the bottom like iOS — drag to dismiss.
- [Command](https://ui.dogxi.me/docs/command.md) `@pawkit/command`: A ⌘K command palette. Press ⌘K right now to try it.

## Rules

1. **If it can be removed, remove it.** Every screen, every component, every frame.
2. **Cut taglines, helper text and secondary labels.** If a screen needs them to make sense, fix the layout.
3. **Good design is mostly typography and spacing.** If something feels off, check spacing first.
4. **Layer with gray, not lines.** Surfaces differ by small steps of gray and a soft shadow. No bordered containers. Hairlines only as inset list separators.
5. **One accent.** `--pk-accent` (blue) for the single primary action and selection. Green only for "on/success", red only for destructive. Everything else is gray.
6. **No slop.** No tag pills everywhere, no italic serif headlines, no negative-kerned display type, no dividers between sections, no section numbering, no gradient soup, no multiple opacities of the same color.
7. **Motion has weight.** Things that move use the spring (`--pk-spring`); things that fade use `--pk-ease`. Press = scale to 0.97. Nothing animates longer than 400ms. Respect `prefers-reduced-motion`.
8. **Respect the cursor.** Highlights glide between items (Fluid Hover). Tooltips wait once, then show at once. Numbers scrub.
9. **Show, don't bar.** Progress reveals the real thing (the photo sharpening), not just a bar.
10. **One little delight per surface.** A pixel pup, a bark, a rolling digit. Never more than one.
11. **Quiet by default.** Sounds are off until the user turns them on. The pup rests; it only reacts when you come close.

## Tokens

| Token | Light | Dark |
| --- | --- | --- |
| `bg` page | `#f9f9fb` | `#0e0e10` |
| `stage` group / showcase | `#ffffff` | `#141417` |
| `surface` cards | `#ffffff` | `#1a1a1e` |
| `raised` popovers, thumbs | `#ffffff` | `#29292f` |
| `fill` controls, tiles | `#f0f0f3` | `#222227` |
| `fill-hover` | `#e7e8ed` | `#2a2a30` |
| `field` / `field-focus` | `#f1f1f4` / `#f1f1f4` | `#222227` / `#26262c` |
| `fg` / `fg-2` / `fg-3` | `#111113` / `#6e6e73` / `#a1a1a6` | `#f0f0f2` / `#a0a0a8` / `#6b6b73` |
| `accent` | `#0a7cff` | `#2b8fff` |

- Type: Inter (+ PingFang SC). 13px secondary, 14px body, 15px card titles, 20px+ titles (semibold, normal tracking).
- Radius: base 12px → sm 6, md 9, lg 12, xl 18, 2xl 24. Nested radius = outer − padding.
- Shadows: `shadow-card` for resting surfaces, `shadow-float` for popovers/panels, `shadow-thumb` for knobs.
- Sizes: controls 28 / 36 / 44px tall. List rows ≥ 44px.

## Tailwind classes

`bg-bg bg-stage bg-surface bg-fill bg-field bg-raised text-fg text-fg-2 text-fg-3 bg-accent text-accent bg-accent-soft shadow-card shadow-float ease-spring ease-pk rounded-lg rounded-xl rounded-2xl`
