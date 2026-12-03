/**
 * Emits everything PawKit ships besides the docs site:
 *   public/r/*.json        shadcn registry items (+ registry.json index, so `@pawkit/<name>` works)
 *   public/docs/*.md       one Markdown page per component: usage + full source, for agents
 *   public/llms.txt        index for agents; public/llms-full.txt has every page inlined
 *   public/skill.md        a Claude skill; also committed to skills/pawkit/SKILL.md
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ELEMENTS_SNIPPETS } from "../src/docs/elements-snippets";
import { localize, toNpm } from "../src/docs/localize";
import { type Group, registry } from "../src/registry/registry";

const BASE = process.env.PAWKIT_URL ?? "https://ui.dogxi.me";
const ROOT = join(import.meta.dir, "..");
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");

const GROUP_EN: Record<Group, string> = {
	控件: "Controls",
	展示: "Display",
	浮层: "Overlays",
	手感: "Feel",
};

const rewrite = (code: string) =>
	code.replaceAll("@/registry/lib/", "@/lib/").replaceAll("@/registry/ui/", "@/components/ui/");

const read = (p: string) => readFile(p, "utf8").catch(() => null);

/* Usage for entries whose docs demo isn't a good standalone example. */
const USAGE: Record<string, string> = {
	theme: `/* src/index.css */
@import "tailwindcss";
@import "@pawkit/ui/styles.css"; /* npm. With shadcn: "./styles/pawkit.css" */

/* Then use the tokens as Tailwind classes: */
/* bg-bg bg-surface bg-fill bg-raised text-fg text-fg-2 text-fg-3 bg-accent text-accent
   shadow-card shadow-float ease-spring ease-pk rounded-lg rounded-xl rounded-2xl */
/* Dark mode: add class="dark" on <html>. Retheme by overriding --pk-accent / --pk-radius. */`,
	utils: `import { cn } from "@pawkit/ui";

<div className={cn("rounded-xl bg-fill p-3", active && "bg-accent text-white", className)} />`,
	"pixel-pup": `import { PixelPup, PupSprite } from "@pawkit/ui";

// Render once, near the root. It is fixed-positioned and remembers where it was dropped.
<PixelPup />
<PixelPup species="cat" palette="midnight" bark="Meow" />
<PixelPup palette={{ body: "#8c95a1", belly: "#fff", ear: "#5e6670", eye: "#111" }} follow />

// Static sprite, e.g. for an avatar or an empty state:
<PupSprite species="dog" palette="shiba" pose="sit" size={4} />

// Want bunnies, accessories, or a no-React embed? See https://pet.dogxi.me`,
};

const install = (name: string) =>
	[
		"```bash",
		"npm i @pawkit/ui",
		"```",
		"",
		"To own and edit the source instead, copy it in with shadcn:",
		"",
		"```bash",
		`npx shadcn@latest add @pawkit/${name}`,
		`# or, without the @pawkit registry configured:`,
		`npx shadcn@latest add ${BASE}/r/${name}.json`,
		"```",
	].join("\n");

const SETUP = `## Setup

React: needs React 19 + Tailwind CSS v4, two ways in (npm or shadcn); pick one per project. No React (Astro, plain HTML, Vue…): \`@pawkit/elements\`.

### npm (default)

\`\`\`bash
npm i @pawkit/ui
\`\`\`

\`\`\`css
@import "tailwindcss";
@import "@pawkit/ui/styles.css";
\`\`\`

\`\`\`tsx
import { Button, Switch, toast, Toaster } from "@pawkit/ui";
\`\`\`

### shadcn (copy the source in, edit freely)

Register the namespace once in \`components.json\`:

\`\`\`json
{
  "registries": {
    "@pawkit": "${BASE}/r/{name}.json"
  }
}
\`\`\`

\`\`\`bash
npx shadcn@latest add @pawkit/theme @pawkit/button
\`\`\`

\`\`\`css
@import "tailwindcss";
@import "./styles/pawkit.css";
\`\`\`

Components land in \`components/ui/\` and import from \`@/components/ui/<name>\`.

### No React: @pawkit/elements

Same tokens and feel as plain CSS classes plus light-DOM custom elements (~4 KB JS gzipped).

\`\`\`bash
npm i @pawkit/elements
\`\`\`

\`\`\`css
@import "tailwindcss";
@import "@pawkit/elements/tailwind.css"; /* or, without Tailwind: <link rel="stylesheet" href=".../@pawkit/elements/pawkit.css"> */
\`\`\`

\`\`\`html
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
\`\`\`

\`\`\`js
import { toast } from "@pawkit/elements";
toast.success("Copied", { description: "…" });
\`\`\`

Write standard HTML (dialog, popover, commandfor, closedby); PawKit fills the gaps in older browsers.

Every component has a Markdown page with usage and full source: \`${BASE}/docs/<name>.md\`.
`;

await mkdir(join(PUBLIC, "r"), { recursive: true });
await mkdir(join(PUBLIC, "docs"), { recursive: true });

const pages: string[] = [];

for (const item of registry) {
	const files = await Promise.all(
		item.files.map(async (f) => ({
			path: f.path.replace(/^registry\//, ""),
			type: item.type === "registry:style" ? "registry:file" : item.type,
			...(f.target ? { target: f.target } : {}),
			content: rewrite((await read(join(SRC, f.path))) ?? ""),
		})),
	);
	const json = {
		$schema: "https://ui.shadcn.com/schema/registry-item.json",
		name: item.name,
		type: item.type,
		title: item.title,
		description: item.description,
		categories: item.group ? [GROUP_EN[item.group].toLowerCase()] : undefined,
		dependencies: item.dependencies,
		registryDependencies: item.registryDependencies?.map((d) => `${BASE}/r/${d}.json`),
		docs: `Usage and design rules: ${BASE}/docs/${item.name}.md`,
		files,
	};
	await writeFile(join(PUBLIC, "r", `${item.name}.json`), `${JSON.stringify(json, null, 2)}\n`);

	// Markdown page for agents.
	const demo = await read(join(SRC, "docs/demos", `${item.name}.tsx`));
	const usage = USAGE[item.name] ?? (demo ? toNpm(rewrite(localize(demo, "en"))).trim() : null);
	const htmlUsage = ELEMENTS_SNIPPETS[item.name]
		? localize(ELEMENTS_SNIPPETS[item.name], "en").trim()
		: null;
	const lang = item.type === "registry:style" ? "css" : "tsx";
	const md = [
		`# ${item.title}`,
		"",
		`> ${item.description}`,
		"",
		item.group ? `Group: ${GROUP_EN[item.group]} · Docs: ${BASE}/docs/${item.name}` : "",
		"",
		"## Install",
		"",
		install(item.name),
		"",
		item.dependencies?.length ? `shadcn also installs: ${item.dependencies.join(", ")}` : "",
		item.registryDependencies?.length
			? `and copies in: ${item.registryDependencies.map((d) => `@pawkit/${d}`).join(", ")}`
			: "",
		"",
		usage ? `## Usage\n\n\`\`\`${lang}\n${usage}\n\`\`\`\n` : "",
		htmlUsage ? `## Without React (@pawkit/elements)\n\n\`\`\`html\n${htmlUsage}\n\`\`\`\n` : "",
		"## Source",
		"",
		"Same code as in the npm package; this is what shadcn copies in.",
		"",
		...files.map(
			(f) =>
				`\`${f.target ?? (f.path.startsWith("ui/") ? `components/${f.path}` : f.path)}\`\n\n\`\`\`${lang}\n${f.content.trim()}\n\`\`\`\n`,
		),
	]
		.filter((l, i, a) => !(l === "" && a[i - 1] === ""))
		.join("\n");
	await writeFile(join(PUBLIC, "docs", `${item.name}.md`), md);
	pages.push(md);
}

await writeFile(
	join(PUBLIC, "r", "registry.json"),
	`${JSON.stringify(
		{
			$schema: "https://ui.shadcn.com/schema/registry.json",
			name: "pawkit",
			homepage: BASE,
			items: registry.map(({ name, type, title, description, group }) => ({
				name,
				type,
				title,
				description,
				categories: group ? [GROUP_EN[group].toLowerCase()] : undefined,
			})),
		},
		null,
		2,
	)}\n`,
);

const design = (await read(join(ROOT, "DESIGN.md"))) ?? "";
const catalog = (link: (name: string) => string) =>
	[
		...(["theme", "utils", "sounds"] as const).map((n) => registry.find((r) => r.name === n)),
		...registry.filter((r) => r.group && r.type === "registry:ui"),
	]
		.filter((r) => r !== undefined)
		.map((r) => `- [${r.title}](${link(r.name)}) \`@pawkit/${r.name}\`: ${r.description}`);

const header = [
	"# PawKit",
	"",
	"> Dogxi's UI kit. Quiet, soft, tactile. React (npm @pawkit/ui or shadcn registry, Tailwind v4 + Radix) and framework-free (@pawkit/elements: CSS classes + custom elements).",
	"",
	SETUP,
	"## Components",
	"",
	...catalog((n) => `${BASE}/docs/${n}.md`),
	"",
	`Everything in one file: ${BASE}/llms-full.txt`,
	"",
];

await writeFile(join(PUBLIC, "llms.txt"), [...header, design].join("\n"));
await writeFile(
	join(PUBLIC, "llms-full.txt"),
	[...header, design, "", "---", "", pages.join("\n\n---\n\n")].join("\n"),
);

const rules = design.slice(design.indexOf("## Rules"));
const skill = `---
name: pawkit
description: Build UI with PawKit (${BASE}), Dogxi's quiet, soft, tactile component kit. React via @pawkit/ui or the shadcn registry (Tailwind v4 + Radix); any other stack via @pawkit/elements (CSS classes + custom elements). Use when the project has PawKit (@pawkit/ui, @pawkit/elements, styles/pawkit.css, components/ui from ui.dogxi.me) or when the user asks for PawKit or Dogxi-style UI.
---

# PawKit

${SETUP}
## Working with PawKit

- Before using a component, fetch its page (\`${BASE}/docs/<name>.md\`): it has a usage example and the full source, so you know the real props.
- Find out which way the project uses PawKit: \`@pawkit/elements\` in package.json → framework-free HTML with \`pk-*\` classes and elements (see "No React" above); \`@pawkit/ui\` in package.json → import from \`@pawkit/ui\`; PawKit files in \`components/ui/\` → import from \`@/components/ui/<name>\` and add missing ones with \`npx shadcn@latest add @pawkit/<name>\`. Don't mix the two in one project.
- Prefer an existing PawKit component over writing your own.
- With shadcn the code is the user's: adjust it in place when needed. With npm, customize through props, \`className\` and the CSS variables (\`--pk-accent\`, \`--pk-radius\`).
- Use token classes (\`bg-surface\`, \`text-fg-2\`, \`shadow-card\`, \`ease-spring\`...), never raw hex colors or arbitrary grays.

## Components

${catalog((n) => `${BASE}/docs/${n}.md`).join("\n")}

${rules}`;
await writeFile(join(PUBLIC, "skill.md"), skill);
await mkdir(join(ROOT, "skills/pawkit"), { recursive: true });
await writeFile(join(ROOT, "skills/pawkit/SKILL.md"), skill);

console.log(
	`registry: ${registry.length} items → public/r, public/docs, llms(-full).txt, skill.md`,
);
