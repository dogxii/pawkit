import * as React from "react";
import type { Group, RegistryEntry } from "@/registry/registry";

export type Lang = "zh" | "en";

const KEY = "pk-lang";
const listeners = new Set<() => void>();

function detect(): Lang {
	try {
		const saved = localStorage.getItem(KEY);
		if (saved === "zh" || saved === "en") return saved;
	} catch {}
	return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

let lang: Lang = detect();
const apply = () => {
	document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
};
apply();

export const getLang = () => lang;

export function setLang(next: Lang) {
	if (next === lang) return;
	lang = next;
	try {
		localStorage.setItem(KEY, next);
	} catch {}
	apply();
	for (const l of listeners) l();
}

export function useLang() {
	return React.useSyncExternalStore(
		(cb) => {
			listeners.add(cb);
			return () => listeners.delete(cb);
		},
		getLang,
		getLang,
	);
}

/** Pick the string for the current language. The docs code view inlines these calls. */
export function tx(zh: string, en: string) {
	return lang === "zh" ? zh : en;
}

const GROUP_EN: Record<Group, string> = {
	控件: "Controls",
	展示: "Display",
	浮层: "Overlays",
	手感: "Feel",
};

export const groupName = (g: Group) => (lang === "zh" ? g : GROUP_EN[g]);

export const describe = (e: RegistryEntry) =>
	lang === "zh" ? (e.descriptionZh ?? e.description) : e.description;

/** Turn `tx("中文", "English")` in demo source into plain code for the active language. */
export function localize(code: string, l: Lang) {
	const str = String.raw`"((?:[^"\\]|\\.)*)"`;
	const call = String.raw`tx\(\s*${str}\s*,\s*${str}\s*,?\s*\)`;
	const pick = (zh: string, en: string) => (l === "zh" ? zh : en);
	return code
		.replace(/^import \{ tx \} from "\.\.\/i18n";\n/m, "")
		.replace(new RegExp(`=\\{${call}\\}`, "g"), (_, zh, en) => `="${pick(zh, en)}"`)
		.replace(new RegExp(`\\{${call}\\}`, "g"), (_, zh, en) => JSON.parse(`"${pick(zh, en)}"`))
		.replace(new RegExp(call, "g"), (_, zh, en) => `"${pick(zh, en)}"`);
}
