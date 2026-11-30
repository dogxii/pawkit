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
