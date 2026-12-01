import { once, place } from "./shared";

/*
 * Positions native popovers next to the button that opened them.
 *
 *   <button popovertarget="emoji">😊</button>
 *   <div id="emoji" popover class="pk-popover" data-side="bottom" data-align="start">…</div>
 *
 * data-side: bottom (default) | top — flips when there is no room.
 * data-align: center (default) | start | end.
 * data-anchor="id" pins it to another element. Opening from JS: el.showPopover({ source: button }).
 * Light dismiss, Esc and focus return are the browser's.
 */

const open = new Map<HTMLElement, Element>();
let lastInvoker: Element | null = null;

function update(el: HTMLElement) {
	const anchor = open.get(el);
	if (anchor?.isConnected) {
		place(el, anchor, {
			side: el.dataset.side,
			align: el.dataset.align,
			gap: Number(el.dataset.gap ?? 8),
		});
	}
}

once("popover", () => {
	document.addEventListener(
		"click",
		(e) => {
			const inv = (e.target as Element | null)?.closest?.("[popovertarget],[commandfor]");
			if (inv) lastInvoker = inv;
		},
		true,
	);
	document.addEventListener(
		"beforetoggle",
		(e) => {
			const el = e.target;
			if (!(el instanceof HTMLElement) || !el.classList.contains("pk-popover")) return;
			const te = e as ToggleEvent & { source?: Element | null };
			if (te.newState !== "open") {
				open.delete(el);
				return;
			}
			const anchor =
				(el.dataset.anchor && document.getElementById(el.dataset.anchor)) ||
				te.source ||
				lastInvoker ||
				document.querySelector(`[popovertarget="${el.id}"],[commandfor="${el.id}"]`);
			if (!anchor) return;
			open.set(el, anchor);
			// After showPopover() returns, before paint: the popover has a size now.
			queueMicrotask(() => update(el));
		},
		true,
	);
	const all = () => {
		for (const el of open.keys()) update(el);
	};
	window.addEventListener("resize", all);
	document.addEventListener("scroll", all, { capture: true, passive: true });
});
