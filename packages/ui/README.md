# @pawkit/ui

Quiet, soft, tactile React components. Docs: **[ui.dogxi.me](https://ui.dogxi.me)**

```bash
npm i @pawkit/ui
```

Needs React 19 and Tailwind CSS v4. Import the styles once, right after Tailwind:

```css
@import "tailwindcss";
@import "@pawkit/ui/styles.css";
```

```tsx
import { Button, Switch, toast, Toaster } from "@pawkit/ui";
// or per component: import { Button } from "@pawkit/ui/button";

<Button variant="primary" onClick={() => toast.success("Saved")}>Save</Button>
<Toaster />
```

Dark mode: put `class="dark"` on `<html>`. Retheme by overriding `--pk-accent` and `--pk-radius`.

Want to edit a component's source? Copy it into your project with shadcn instead:
`npx shadcn@latest add https://ui.dogxi.me/r/button.json`

MIT © Dogxi
