/** Matches the item that is "on": works for links (aria-current), radios, tabs, or a plain flag. */
export const SELECTED =
	'[aria-current]:not([aria-current="false"]), [aria-checked="true"], [aria-selected="true"], [data-active]';

export const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";

export function define(name: string, ctor: CustomElementConstructor) {
	if (isBrowser && !customElements.get(name)) customElements.define(name, ctor);
}

/** Runs a document-level setup once, even if the module ends up bundled twice. */
export function once(key: string, fn: () => void) {
	if (!isBrowser) return;
	const w = window as unknown as { __pawkit?: Set<string> };
	w.__pawkit ??= new Set();
	const flags = w.__pawkit;
	if (flags.has(key)) return;
	flags.add(key);
	fn();
}

export const itemValue = (el: Element) =>
	(el as HTMLElement).dataset.value ?? el.getAttribute("value") ?? el.textContent?.trim() ?? "";

/** Fixed-position `el` next to `anchor`, flipping and clamping to stay on screen. */
export function place(
	el: HTMLElement,
	anchor: Element,
	{
		side = "bottom",
		align = "center",
		gap = 8,
	}: { side?: string; align?: string; gap?: number } = {},
) {
	const a = anchor.getBoundingClientRect();
	const w = el.offsetWidth;
	const h = el.offsetHeight;
	const vw = document.documentElement.clientWidth;
	const vh = window.innerHeight;
	const below = a.bottom + gap;
	const above = a.top - gap - h;
	let actual = side === "top" ? "top" : "bottom";
	if (actual === "bottom" && below + h > vh - 8 && above >= 8) actual = "top";
	else if (actual === "top" && above < 8 && below + h <= vh - 8) actual = "bottom";
	const top = actual === "top" ? above : below;
	let left =
		align === "start" ? a.left : align === "end" ? a.right - w : a.left + a.width / 2 - w / 2;
	left = Math.max(8, Math.min(left, vw - w - 8));
	el.style.left = `${Math.round(left)}px`;
	el.style.top = `${Math.round(top)}px`;
	el.style.transformOrigin = `${Math.round(a.left + a.width / 2 - left)}px ${actual === "top" ? h : 0}px`;
	el.dataset.placedSide = actual;
}

/** HTMLElement in the browser, a stub on the server, so importing never crashes during SSR. */
export const Base: typeof HTMLElement = isBrowser
	? HTMLElement
	: (class {} as unknown as typeof HTMLElement);
