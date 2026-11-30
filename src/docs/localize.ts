/* Pure: also used by scripts/build-registry.ts to write agent docs. */

/** Turn `tx("中文", "English")` in demo source into plain code for the active language. */
export function localize(code: string, l: "zh" | "en") {
	const str = String.raw`"((?:[^"\\]|\\.)*)"`;
	const call = String.raw`tx\(\s*${str}\s*,\s*${str}\s*,?\s*\)`;
	const pick = (zh: string, en: string) => (l === "zh" ? zh : en);
	return code
		.replace(/^import \{ tx \} from "\.\.\/i18n";\n/m, "")
		.replace(new RegExp(`=\\{${call}\\}`, "g"), (_, zh, en) => `="${pick(zh, en)}"`)
		.replace(new RegExp(`\\{${call}\\}`, "g"), (_, zh, en) => JSON.parse(`"${pick(zh, en)}"`))
		.replace(new RegExp(call, "g"), (_, zh, en) => `"${pick(zh, en)}"`);
}

/** Rewrite shadcn-style imports (`@/components/ui/x`, `@/lib/x`) into one `@pawkit/ui` import. */
export function toNpm(code: string) {
	const re = /^import (type )?\{([^}]*)\} from "@\/(?:components\/ui|lib)\/[\w-]+";\n/gm;
	const names: string[] = [];
	let at = -1;
	const rest = code.replace(
		re,
		(_m, typeOnly: string | undefined, list: string, offset: number) => {
			if (at < 0) at = offset;
			for (const raw of list.split(",")) {
				const n = raw.trim();
				if (!n) continue;
				const name = typeOnly && !n.startsWith("type ") ? `type ${n}` : n;
				if (!names.includes(name)) names.push(name);
			}
			return "";
		},
	);
	if (at < 0) return code;
	const one = `import { ${names.join(", ")} } from "@pawkit/ui";\n`;
	const line =
		one.length <= 100
			? one
			: `import {\n${names.map((n) => `\t${n},`).join("\n")}\n} from "@pawkit/ui";\n`;
	return rest.slice(0, at) + line + rest.slice(at);
}
