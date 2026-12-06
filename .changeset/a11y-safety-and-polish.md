---
"@pawkit/ui": minor
"@pawkit/elements": minor
---

Accessibility, interaction safety, and polish:

- **Toast** (`@pawkit/ui` & `@pawkit/elements`): make cards focusable (`tabIndex=0`) so Escape closes and hands focus to the next toast; use `role="alert"` for errors and remove redundant `aria-live` on the region; pause timers on focus; ignore taps on interactive children; add optional `action` button and configurable `Toaster` `label`.
- **Sheet** (`@pawkit/ui`): enable vertical scrolling inside long sheets (`overflow-y-auto`, `overscroll-contain`), prevent scrolled bottom sheets from accidentally dismissing when pulling down (while keeping the sticky drag handle draggable), and compose caller `ref` and pointer handlers instead of overwriting them.
- **Dropzone** (`@pawkit/ui`): require `upload` explicitly (export `simulateUpload` for demos so production never silently fakes uploads), enforce `accept` on dropped files with `onReject`, guard against stale upload callbacks, expose `role="progressbar"` attributes, and make `errorLabel` / `removeLabel` configurable.
- **Tuner / Dialog / Stepper** (`@pawkit/ui`): mark collapsed `Tuner` body `inert` with `aria-controls`, label `TunerNumber` inputs via `aria-labelledby`, and add configurable labels (`resetLabel`, `toggleLabel`, `onText`, `offText`, `closeLabel`, `decreaseLabel`, `increaseLabel`).
- **PixelPup & sounds** (`@pawkit/ui`): decouple opt-in UI audio from `prefers-reduced-motion`, honor `prefers-reduced-motion` for PixelPup's JS frame loops, and match default bark language to the document (`zh` vs `en`).
- **Utilities & packaging** (`@pawkit/ui`): teach `cn()` about PawKit custom `ease-*` and `animate-*` tokens via `extendTailwindMerge`; declare `tailwindcss >= 4` in `peerDependencies`.
