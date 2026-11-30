/**
 * Builds the npm package @pawkit/ui from the same source as the shadcn registry.
 * One ESM file + .d.ts per component (tree-shakes by default), plus styles.css,
 * which carries the tokens and tells Tailwind to scan the package.
 */

import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { $ } from "bun";

const ROOT = join(import.meta.dir, "..");
const PKG = join(ROOT, "packages/ui");
const SRC = join(ROOT, "src/registry");

await rm(join(PKG, "src"), { recursive: true, force: true });
await rm(join(PKG, "dist"), { recursive: true, force: true });

const toPackage = (code: string, dir: "ui" | "lib") =>
	code
		.replace(/from "@\/registry\/lib\/([\w-]+)"/g, (_, m) =>
			dir === "ui" ? `from "../lib/${m}.js"` : `from "./${m}.js"`,
		)
		.replace(/from "@\/registry\/ui\/([\w-]+)"/g, (_, m) =>
			dir === "ui" ? `from "./${m}.js"` : `from "../ui/${m}.js"`,
		);

const modules: string[] = [];
for (const dir of ["lib", "ui"] as const) {
	await mkdir(join(PKG, "src", dir), { recursive: true });
	for (const file of (await readdir(join(SRC, dir))).sort()) {
		const code = await readFile(join(SRC, dir, file), "utf8");
		const client = dir === "ui" || /\buse[A-Z]\w*\(|\bReact\.use/.test(code);
		await writeFile(
			join(PKG, "src", dir, file),
			`${client ? '"use client";\n\n' : ""}${toPackage(code, dir)}`,
		);
		modules.push(`./${dir}/${file.replace(/\.tsx?$/, ".js")}`);
	}
}
await writeFile(
	join(PKG, "src/index.ts"),
	`${modules.map((m) => `export * from "${m}";`).join("\n")}\n`,
);

const css = await readFile(join(ROOT, "src/styles/pawkit.css"), "utf8");
await writeFile(
	join(PKG, "styles.css"),
	`${css.trimEnd()}\n\n/* Let Tailwind see the classes used inside the package. */\n@source "./dist";\n`,
);
await cp(join(ROOT, "LICENSE"), join(PKG, "LICENSE"));

await $`npx tsc -p ${join(PKG, "tsconfig.json")}`;
console.log(`@pawkit/ui: ${modules.length} modules → packages/ui/dist`);
