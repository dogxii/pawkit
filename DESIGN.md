# PawKit Design Principles

Distilled from ~175 bookmarked posts. Give this file to any agent before it builds UI with PawKit.

## Feel

Quiet, soft, tactile. Light and airy by default, layered dark mode. Like an iOS settings screen that learned a few tricks from game UI.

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
