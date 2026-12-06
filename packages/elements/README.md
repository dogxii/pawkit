# @pawkit/elements

PawKit without a framework. Quiet, soft, tactile: the same tokens and feel as [`@pawkit/ui`](https://www.npmjs.com/package/@pawkit/ui), as plain CSS classes and a few light-DOM custom elements. Works in Astro, plain HTML, Vue, Svelte, Solid, Tauri, a browser extension… about 4 KB of JS gzipped.

```bash
npm i @pawkit/elements
```

```css
/* With Tailwind v4: tokens, utilities (bg-surface, text-fg-2…) and component classes */
@import "tailwindcss";
@import "@pawkit/elements/tailwind.css";
```

```html
<!-- Without Tailwind -->
<link rel="stylesheet" href="/node_modules/@pawkit/elements/pawkit.css" />
<script type="module">
  import "@pawkit/elements";
</script>
```

Dark mode: `class="dark"` on `<html>`. Retheme by overriding `--pk-accent`, `--pk-radius`, `--pk-bg`…

## Classes

```html
<button class="pk-button" data-variant="primary">Save</button>
<!-- data-variant: primary | secondary (default) | solid | surface | ghost | danger -->
<!-- data-size: sm | md (default) | lg | icon | icon-sm; aria-busy="true" shows a spinner -->

<div class="pk-card"><h3 class="pk-card-title">Title</h3><p class="pk-card-description">…</p></div>

<div class="pk-list">
  <a class="pk-list-item" href="/a">Row</a>
  <label class="pk-list-item">Wi-Fi <input type="checkbox" role="switch" class="pk-switch" /></label>
</div>

<label class="pk-label">Name <input class="pk-input" /></label>
<textarea class="pk-input"></textarea>
<input type="checkbox" class="pk-checkbox" checked />
<kbd class="pk-kbd">⌘K</kbd> <img class="pk-avatar" src="…" alt="" />
```

## Elements

```html
<!-- A pill glides to the selection. Buttons: managed radio group, arrow keys, `change` event. -->
<pk-segmented aria-label="Range">
  <button data-active>Day</button><button>Week</button><button>Month</button>
</pk-segmented>

<!-- Links: mark the current one; data-variant="line" for an underline. -->
<pk-segmented data-variant="line">
  <a href="/posts" aria-current="page">Posts</a><a href="/notes">Notes</a>
</pk-segmented>

<!-- Tabs: role="tablist" + aria-controls toggles the panels. -->
<pk-segmented role="tablist"><button aria-controls="p1">One</button><button aria-controls="p2">Two</button></pk-segmented>

<!-- One highlight glides between items. `rest` keeps it on the current item. -->
<pk-fluid><a href="/blog">Blog</a><a href="/projects">Projects</a></pk-fluid>
```

```js
import { toast } from "@pawkit/elements";
toast("Saved");
toast.success("Copied", { description: "Paste it anywhere" });
toast.error("Failed");
toast("Moved to Trash", { action: { label: "Undo", onClick: restore } });
```

Hover or focus pauses the stack; click it, or press Escape on a focused toast, to dismiss it.

## Overlays: write standard HTML

Dialogs and popovers are the browser's own `<dialog>` and `[popover]`. PawKit styles and animates them, and fills the gaps in browsers that don't support these yet: invoker commands, `closedby`, and positioning next to the trigger.

```html
<button class="pk-button" commandfor="hi" command="show-modal">Open</button>
<dialog id="hi" class="pk-dialog" closedby="any">
  <h2 class="pk-dialog-title">Hello</h2>
  <p class="pk-dialog-description">Esc or a click outside closes it.</p>
  <button class="pk-button" commandfor="hi" command="close">Done</button>
</dialog>

<button class="pk-button" popovertarget="menu">More</button>
<div id="menu" popover class="pk-popover" data-align="start">…</div>

<button class="pk-button" data-size="icon" aria-label="Search" data-tooltip="Search">…</button>
```

Import a piece on its own: `import "@pawkit/elements/segmented"` (also `fluid`, `toast`, `dialog`, `popover`, `tooltip`).

Docs and design rules: https://ui.dogxi.me · MIT
