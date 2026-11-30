import * as React from "react";

const listeners = new Set<() => void>();
const isDark = () => document.documentElement.classList.contains("dark");

export function setDark(dark: boolean) {
	const root = document.documentElement;
	root.classList.add("[&_*]:!transition-none");
	root.classList.toggle("dark", dark);
	localStorage.setItem("pk-theme", dark ? "dark" : "light");
	requestAnimationFrame(() => root.classList.remove("[&_*]:!transition-none"));
	for (const l of listeners) l();
}

export function useDark() {
	return React.useSyncExternalStore(
		(cb) => {
			listeners.add(cb);
			return () => listeners.delete(cb);
		},
		isDark,
		() => false,
	);
}
