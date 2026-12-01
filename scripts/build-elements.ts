/**
 * Builds packages/elements (@pawkit/elements) from src/elements:
 *   dist/*.js + d.ts    the custom elements and enhancers
 *   pawkit.css          standalone: tokens + base + component classes, no Tailwind needed
 *   tailwind.css        the same, plus the Tailwind theme bridge (bg-surface, text-fg-2…)
 */

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { $ } from "bun";

const ROOT = join(import.meta.dir, "..");
const SRC = join(ROOT, "src/elements");
const PKG = join(ROOT, "packages/elements");

await rm(join(PKG, "src"), { recursive: true, force: true });
await rm(join(PKG, "dist"), { recursive: true, force: true });
await mkdir(join(PKG, "src"), { recursive: true });

for (const f of await readdir(SRC)) {
	if (!f.endsWith(".ts")) continue;
	const code = (await readFile(join(SRC, f), "utf8"))
		.replace(/from "(\.\/[\w-]+)"/g, 'from "$1.js"')
		.replace(/import "(\.\/[\w-]+)"/g, 'import "$1.js"');
	await writeFile(join(PKG, "src", f), code);
}

const tokens = await readFile(join(ROOT, "src/styles/pawkit.css"), "utf8");
const components = await readFile(join(SRC, "components.css"), "utf8");
const plain = tokens
	.replace(/@custom-variant[^\n]*\n/, "")
	.replace(/@theme inline \{[\s\S]*?\n\}\n/, "");
if (plain.includes("@theme") || plain.includes("@custom-variant"))
	throw new Error("token strip failed");

await writeFile(
	join(PKG, "pawkit.css"),
	`/* @pawkit/elements — standalone. <link rel="stylesheet" href=".../pawkit.css"> */\n@layer theme, base, components, utilities;\n\n${plain}\n${components}`,
);
await writeFile(
	join(PKG, "tailwind.css"),
	`/* @pawkit/elements for Tailwind v4: @import "tailwindcss"; @import "@pawkit/elements/tailwind.css"; */\n${tokens}\n${components}`,
);
await Bun.write(join(PKG, "LICENSE"), Bun.file(join(ROOT, "LICENSE")));

await $`npx tsc -p ${join(PKG, "tsconfig.json")}`;
await $`bun build ${join(PKG, "src/index.ts")} --minify --outfile ${join(PKG, "dist/pawkit.min.js")}`.quiet();
const size = (await Bun.file(join(PKG, "dist/pawkit.min.js")).arrayBuffer()).byteLength;
console.log(`@pawkit/elements built · bundle ${(size / 1024).toFixed(1)} KB min`);
