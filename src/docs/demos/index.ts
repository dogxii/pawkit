import type { ComponentType } from "react";
import { registry } from "@/registry/registry";

const modules = import.meta.glob<{ default: ComponentType }>("./*.tsx", { eager: true });
const sources = import.meta.glob<string>("./*.tsx", {
	eager: true,
	query: "?raw",
	import: "default",
});
const componentSources = import.meta.glob<string>("../../registry/**/*.{ts,tsx}", {
	eager: true,
	query: "?raw",
	import: "default",
});

const forUsers = (code: string) =>
	code.replaceAll("@/registry/lib/", "@/lib/").replaceAll("@/registry/ui/", "@/components/ui/");

export function getDemo(name: string) {
	const mod = modules[`./${name}.tsx`];
	if (!mod) return null;
	return {
		Demo: mod.default,
		code: forUsers(sources[`./${name}.tsx`] ?? ""),
		source: forUsers(
			componentSources[`../../${registry.find((r) => r.name === name)?.files[0].path ?? ""}`] ?? "",
		),
	};
}
