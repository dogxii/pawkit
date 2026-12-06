import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { adaptPm } from "../src/docs/components/code";
import { ELEMENTS_SNIPPETS } from "../src/docs/elements-snippets";
import { localize, toNpm } from "../src/docs/localize";
import { cn } from "../src/registry/lib/utils";
import { components, registry } from "../src/registry/registry";

const ROOT = join(import.meta.dir, "..");

describe("localize & toNpm", () => {
	test("inlines tx() calls in JSX children, attributes, and expressions", () => {
		const src = [
			'import { tx } from "../i18n";',
			'const x = tx("周", "Week");',
			'<Button label={tx("间距", "Gap")}>{tx("发布", "Publish")}</Button>;',
		].join("\n");

		expect(localize(src, "zh")).toBe('const x = "周";\n<Button label="间距">发布</Button>;');
		expect(localize(src, "en")).toBe('const x = "Week";\n<Button label="Gap">Publish</Button>;');
	});

	test("merges shadcn imports into a single @pawkit/ui import", () => {
		const src = [
			'import { Button } from "@/components/ui/button";',
			'import type { PupPalette } from "@/components/ui/pixel-pup";',
			'import { cn } from "@/lib/utils";',
			"",
			"export const x = 1;",
		].join("\n");

		expect(toNpm(src)).toBe(
			'import { Button, type PupPalette, cn } from "@pawkit/ui";\n\nexport const x = 1;',
		);
	});

	test("every demo file localizes without leftover tx() in both languages", async () => {
		const dir = join(ROOT, "src/docs/demos");
		const files = (await readdir(dir)).filter((f) => f.endsWith(".tsx"));
		expect(files.length).toBeGreaterThanOrEqual(components.length);

		for (const f of files) {
			const raw = await readFile(join(dir, f), "utf8");
			for (const lang of ["zh", "en"] as const) {
				const out = localize(raw, lang);
				expect(out).not.toContain("tx(");
				expect(out).not.toContain('from "../i18n"');
			}
		}
	});

	test("every @pawkit/elements snippet maps to a registry item and localizes cleanly", () => {
		const names = new Set(registry.map((r) => r.name));
		for (const [name, snippet] of Object.entries(ELEMENTS_SNIPPETS)) {
			expect(names.has(name)).toBe(true);
			for (const lang of ["zh", "en"] as const) {
				const out = localize(snippet, lang);
				expect(out).not.toContain("tx(");
				expect(out).not.toContain('""');
			}
		}
	});
});

describe("registry & styles integrity", () => {
	test("all registry files, demos, and dependencies exist", () => {
		const names = new Set(registry.map((r) => r.name));
		expect(names.size).toBe(registry.length);

		for (const entry of registry) {
			for (const f of entry.files) {
				expect(existsSync(join(ROOT, "src", f.path))).toBe(true);
			}
			for (const dep of entry.registryDependencies ?? []) {
				expect(names.has(dep)).toBe(true);
			}
			if (entry.group) {
				expect(existsSync(join(ROOT, "src/docs/demos", `${entry.name}.tsx`))).toBe(true);
			}
		}
	});

	test("standalone CSS token strip leaves no Tailwind-only directives", async () => {
		const tokens = await readFile(join(ROOT, "src/styles/pawkit.css"), "utf8");
		const plain = tokens
			.replace(/@custom-variant[^\n]*\n/, "")
			.replace(/@theme inline \{[\s\S]*?\n\}\n/, "");
		expect(plain).not.toContain("@theme");
		expect(plain).not.toContain("@custom-variant");
		expect(plain).toContain("--pk-accent");
	});
});

describe("helpers", () => {
	test("adaptPm rewrites npm and npx commands for pnpm and bun", () => {
		expect(adaptPm("npm i @pawkit/ui", "npm")).toBe("npm i @pawkit/ui");
		expect(adaptPm("npm i @pawkit/ui", "pnpm")).toBe("pnpm add @pawkit/ui");
		expect(adaptPm("npm i @pawkit/ui", "bun")).toBe("bun add @pawkit/ui");
		expect(adaptPm("npx shadcn@latest add @pawkit/button", "pnpm")).toBe(
			"pnpm dlx shadcn@latest add @pawkit/button",
		);
		expect(adaptPm("npx skills add dogxii/pawkit", "bun")).toBe("bunx skills add dogxii/pawkit");
	});

	test("cn merges conflicting Tailwind utilities, including PawKit theme tokens", () => {
		expect(cn("h-9 px-3", "h-7")).toBe("px-3 h-7");
		expect(cn("ease-spring", "ease-pk")).toBe("ease-pk");
		expect(cn("animate-pk-in", "animate-pk-out")).toBe("animate-pk-out");
	});
});
