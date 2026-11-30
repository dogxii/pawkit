import type { ComponentType } from "react";

const modules = import.meta.glob<{ default: ComponentType }>("./*.tsx", { eager: true });
const sources = import.meta.glob<string>("./*.tsx", {
	eager: true,
	query: "?raw",
	import: "default",
});
const componentSources = import.meta.glob<string>("../../registry/ui/*.tsx", {
	eager: true,
	query: "?raw",
	import: "default",
});

const forUsers = (code: string) =>
	code
		.replaceAll("@/registry/lib/utils", "@/lib/utils")
		.replaceAll("@/registry/ui/", "@/components/ui/");

export function getDemo(name: string) {
	const mod = modules[`./${name}.tsx`];
	if (!mod) return null;
	return {
		Demo: mod.default,
		code: forUsers(sources[`./${name}.tsx`] ?? ""),
		source: forUsers(componentSources[`../../registry/ui/${name}.tsx`] ?? ""),
	};
}
