import { once, place } from "./shared";

/*
 * <button data-tooltip="Search" aria-label="Search">…</button>
 *
 * Waits once, then shows at once while you move between items.
 * data-tooltip-side="bottom" to put it below. Touch is ignored; keyboard focus shows it.
 * The tooltip is visual only: give icon buttons an aria-label too.
 */

const DELAY = 500;
const WARM = 400;

let tip: HTMLElement | null = null;
let current: HTMLElement | null = null;
let timer = 0;
let warmUntil = 0;

function el() {
	if (!tip?.isConnected) {
		tip = document.createElement("div");
		tip.className = "pk-tooltip";
		tip.setAttribute("role", "tooltip");
		tip.setAttribute("aria-hidden", "true");
		if (typeof tip.showPopover === "function") tip.popover = "manual";
		else tip.style.zIndex = "2147483000";
		document.body.append(tip);
	}
	return tip;
}

function show(target: HTMLElement) {
	const t = el();
	t.textContent = target.dataset.tooltip ?? "";
	if (t.popover && !t.matches(":popover-open")) t.showPopover();
	const instant = Date.now() < warmUntil;
	t.toggleAttribute("data-instant", instant);
	place(t, target, { side: target.dataset.tooltipSide ?? "top", gap: 6 });
	if (instant) t.setAttribute("data-open", "");
	else requestAnimationFrame(() => current === target && t.setAttribute("data-open", ""));
}

function hide() {
	clearTimeout(timer);
	if (!current) return;
	current = null;
	if (tip?.hasAttribute("data-open")) warmUntil = Date.now() + WARM;
	tip?.removeAttribute("data-open");
	const t = tip;
	window.setTimeout(() => {
		if (!current && t?.popover && t.matches(":popover-open")) t.hidePopover();
	}, 150);
}

function enter(target: HTMLElement, delay: number) {
	if (target === current) return;
	hide();
	current = target;
	const wait = Date.now() < warmUntil ? 0 : delay;
	if (wait) timer = window.setTimeout(() => current === target && show(target), wait);
	else show(target);
}

once("tooltip", () => {
	document.addEventListener("pointerover", (e) => {
		if (e.pointerType === "touch") return;
		const t = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tooltip]");
		if (t) enter(t, DELAY);
		else if (current) hide();
	});
	document.addEventListener("pointerout", (e) => {
		if (current && !current.contains(e.relatedTarget as Node)) hide();
	});
	document.addEventListener("focusin", (e) => {
		const t = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tooltip]");
		if (t?.matches(":focus-visible")) enter(t, 0);
	});
	document.addEventListener("focusout", hide);
	document.addEventListener("pointerdown", hide);
	document.addEventListener("keydown", (e) => e.key === "Escape" && hide());
	document.addEventListener("scroll", hide, { capture: true, passive: true });
});
