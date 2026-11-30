/**
 * Emits a shadcn-compatible registry into public/r/ and an llms.txt for agents.
 * Install: npx shadcn@latest add https://ui.dogxi.me/r/button.json
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { registry } from "../src/registry/registry";

const BASE = process.env.PAWKIT_URL ?? "https://ui.dogxi.me";
const SRC = join(import.meta.dir, "../src");
const OUT = join(import.meta.dir, "../public/r");

const rewrite = (code: string) =>
	code.replaceAll("@/registry/lib/", "@/lib/").replaceAll("@/registry/ui/", "@/components/ui/");

await mkdir(OUT, { recursive: true });

for (const item of registry) {
	const files = await Promise.all(
		item.files.map(async (f) => ({
			path: f.path.replace(/^registry\//, ""),
			type: item.type === "registry:style" ? "registry:file" : item.type,
			...(f.target ? { target: f.target } : {}),
			content: rewrite(await readFile(join(SRC, f.path), "utf8")),
		})),
	);
	const json = {
		$schema: "https://ui.shadcn.com/schema/registry-item.json",
		name: item.name,
		type: item.type,
		title: item.title,
		description: item.description,
		dependencies: item.dependencies,
		registryDependencies: item.registryDependencies?.map((d) => `${BASE}/r/${d}.json`),
		files,
	};
	await writeFile(join(OUT, `${item.name}.json`), `${JSON.stringify(json, null, 2)}\n`);
}

await writeFile(
	join(OUT, "registry.json"),
	`${JSON.stringify(
		{
			$schema: "https://ui.shadcn.com/schema/registry.json",
			name: "pawkit",
			homepage: BASE,
			items: registry.map(({ name, type, title, description }) => ({
				name,
				type,
				title,
				description,
			})),
		},
		null,
		2,
	)}\n`,
);

const design = await readFile(join(import.meta.dir, "../DESIGN.md"), "utf8");
const llms = [
	"# PawKit",
	"",
	"> Dogxi's React UI kit. Quiet, soft, tactile. Tailwind v4 + Radix. You own the code.",
	"",
	"## Install",
	"",
	...registry.map(
		(r) =>
			`- [${r.title}](${BASE}/r/${r.name}.json): ${r.description} \`npx shadcn@latest add ${BASE}/r/${r.name}.json\``,
	),
	"",
	design,
].join("\n");
await writeFile(join(import.meta.dir, "../public/llms.txt"), llms);

console.log(`registry: ${registry.length} items → public/r`);
