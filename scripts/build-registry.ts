/**
 * Emits everything PawKit ships besides the docs site:
 *   public/r/*.json        shadcn registry items (+ registry.json index, so `@pawkit/<name>` works)
 *   public/docs/*.md       one Markdown page per component: usage + full source, for agents
 *   public/llms.txt        index for agents; public/llms-full.txt has every page inlined
 *   public/skill.md        a Claude skill; also committed to skills/pawkit/SKILL.md
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { localize } from "../src/docs/localize";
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
@import "./styles/pawkit.css";

/* Then use the tokens as Tailwind classes: */
/* bg-bg bg-surface bg-fill bg-raised text-fg text-fg-2 text-fg-3 bg-accent text-accent
   shadow-card shadow-float ease-spring ease-pk rounded-lg rounded-xl rounded-2xl */
/* Dark mode: add class="dark" on <html>. Retheme by overriding --pk-accent / --pk-radius. */`,
	utils: `import { cn } from "@/lib/utils";

<div className={cn("rounded-xl bg-fill p-3", active && "bg-accent text-white", className)} />`,
	"pixel-pup": `import { PixelPup } from "@/components/ui/pixel-pup";

// Render once, near the root. It is fixed-positioned and remembers where it was dropped.
<PixelPup />
<PixelPup species="cat" palette="midnight" bark="Meow" />
<PixelPup palette={{ body: "#8c95a1", belly: "#fff", ear: "#5e6670", eye: "#111" }} follow />

// Static sprite, e.g. for an avatar or an empty state:
import { PupSprite } from "@/components/ui/pixel-pup";
<PupSprite species="dog" palette="shiba" pose="sit" size={4} />

// Want bunnies, accessories, or a no-React embed? See https://pet.dogxi.me`,
};

const install = (name: string) =>
	[
		"```bash",
		`npx shadcn@latest add @pawkit/${name}`,
		`# or, without the @pawkit registry configured:`,
		`npx shadcn@latest add ${BASE}/r/${name}.json`,
		"```",
	].join("\n");

const SETUP = `## Setup

PawKit is a shadcn registry: components are copied into your project as source. Needs React 19 + Tailwind CSS v4.

1. Register the namespace once in \`components.json\`:

\`\`\`json
{
  "registries": {
    "@pawkit": "${BASE}/r/{name}.json"
  }
}
\`\`\`

2. Install the theme and import it after Tailwind:

\`\`\`bash
npx shadcn@latest add @pawkit/theme
\`\`\`

\`\`\`css
@import "tailwindcss";
@import "./styles/pawkit.css";
\`\`\`

3. Add components: \`npx shadcn@latest add @pawkit/button @pawkit/list\`. Dependencies come along.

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
	const usage = USAGE[item.name] ?? (demo ? rewrite(localize(demo, "en")).trim() : null);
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
		item.dependencies?.length ? `npm dependencies: ${item.dependencies.join(", ")}` : "",
		item.registryDependencies?.length
			? `Also installs: ${item.registryDependencies.map((d) => `@pawkit/${d}`).join(", ")}`
			: "",
		"",
		usage ? `## Usage\n\n\`\`\`${lang}\n${usage}\n\`\`\`\n` : "",
		"## Source",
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
	"> Dogxi's React UI kit. Quiet, soft, tactile. Tailwind v4 + Radix, distributed as a shadcn registry: you own the code.",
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
description: Build React UI with PawKit (${BASE}), Dogxi's quiet, soft, tactile component kit on Tailwind v4 + Radix, installed through the shadcn CLI. Use when the project has PawKit components (styles/pawkit.css, components/ui from ui.dogxi.me) or when the user asks for PawKit or Dogxi-style UI.
---

# PawKit

${SETUP}
## Working with PawKit

- Before using a component, fetch its page (\`${BASE}/docs/<name>.md\`): it has a usage example and the full source, so you know the real props.
- Check \`components/ui/\` first; if a component is missing, install it with the CLI rather than writing your own.
- The code is the user's after install. Adjust it in place when needed, but keep the look consistent with the rules below.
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
