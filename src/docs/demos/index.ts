import type { ComponentType } from "react";
import { registry } from "@/registry/registry";

const modules = import.meta.glob<{ default: ComponentType }>("./*.tsx", { eager: true });
// Raw sources load on demand (Code tab, Source section) so they stay out of the main bundle.
const sources = import.meta.glob<string>("./*.tsx", {
	query: "?raw",
	import: "default",
});
const componentSources = import.meta.glob<string>("../../registry/**/*.{ts,tsx}", {
	query: "?raw",
	import: "default",
});

const forUsers = (code: string) =>
	code.replaceAll("@/registry/lib/", "@/lib/").replaceAll("@/registry/ui/", "@/components/ui/");

const lazyText = (load: (() => Promise<string>) | undefined) =>
	load ? async () => forUsers(await load()) : null;

export function getDemo(name: string) {
	const mod = modules[`./${name}.tsx`];
	if (!mod) return null;
	const sourcePath = registry.find((r) => r.name === name)?.files[0].path;
	return {
		Demo: mod.default,
		loadCode: lazyText(sources[`./${name}.tsx`]),
		loadSource: sourcePath ? lazyText(componentSources[`../../${sourcePath}`]) : null,
	};
}
