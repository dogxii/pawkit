import { Base, define, isBrowser } from "./shared";

type Kind = "default" | "success" | "error";
export interface ToastOptions {
	description?: string;
	/** ms; default 3200. */
	duration?: number;
	/** One small button, e.g. Undo. Clicking it runs onClick and dismisses the toast. */
	action?: { label: string; onClick: () => void };
}

const ICONS: Record<Exclude<Kind, "default">, string> = {
	success:
		'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
	error:
		'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>',
};

interface TimerState {
	remaining: number;
	started: number;
	timer: number;
}

const timers = new Map<HTMLElement, TimerState>();

/** <pk-toaster> — created on the first toast(); add one yourself only to restyle it. Hover or focus fans the stack out. */
export class PkToaster extends Base {
	#hover = false;
	#focus = false;

	get expanded() {
		return this.#hover || this.#focus;
	}

	connectedCallback() {
		// Each toast is its own live region (status / alert); the toaster isn't one too, or every toast is read twice.
		this.setAttribute("role", "region");
		if (!this.hasAttribute("aria-label")) this.setAttribute("aria-label", "Notifications");
		this.addEventListener("pointerenter", this.#enter);
		this.addEventListener("pointerleave", this.#leave);
		this.addEventListener("focusin", this.#focusIn);
		this.addEventListener("focusout", this.#focusOut);
	}

	disconnectedCallback() {
		this.removeEventListener("pointerenter", this.#enter);
		this.removeEventListener("pointerleave", this.#leave);
		this.removeEventListener("focusin", this.#focusIn);
		this.removeEventListener("focusout", this.#focusOut);
	}

	#enter = () => this.#set("hover", true);
	#leave = () => this.#set("hover", false);
	#focusIn = () => this.#set("focus", true);
	#focusOut = (e: FocusEvent) => {
		if (!this.contains(e.relatedTarget as Node | null)) this.#set("focus", false);
	};

	/** Call after removing a focused toast: removal doesn't fire focusout everywhere. */
	syncFocus() {
		if (this.#focus && !this.contains(document.activeElement)) this.#set("focus", false);
	}

	#set(reason: "hover" | "focus", value: boolean) {
		const was = this.expanded;
		if (reason === "hover") this.#hover = value;
		else this.#focus = value;
		if (this.expanded === was) return;
		if (this.expanded) this.#pause();
		else this.#resume();
		this.layout();
	}

	#pause() {
		const now = Date.now();
		for (const [el, s] of timers) {
			if (!this.contains(el)) continue;
			window.clearTimeout(s.timer);
			s.timer = 0;
			s.remaining = Math.max(600, s.remaining - (now - s.started));
		}
	}
	#resume() {
		const now = Date.now();
		for (const [el, s] of timers) {
			if (!this.contains(el) || s.timer) continue;
			s.started = now;
			s.timer = window.setTimeout(() => dismiss(el), s.remaining);
		}
	}

	layout() {
		const list = [...this.querySelectorAll<HTMLElement>(":scope > .pk-toast")];
		const open = this.expanded;
		let offset = 0;
		list.reverse().forEach((t, depth) => {
			const y = open ? -offset : -depth * 8;
			offset += t.offsetHeight + 8;
			t.style.translate = `0 ${y}px`;
			t.style.scale = String(open ? 1 : 1 - depth * 0.05);
			t.style.opacity = depth > 2 ? "0" : "";
			t.style.zIndex = String(list.length - depth);
		});
	}
}

define("pk-toaster", PkToaster);

let host: PkToaster | null = null;
function toaster(): PkToaster {
	if (!host?.isConnected) {
		const el = document.querySelector("pk-toaster") ?? document.createElement("pk-toaster");
		if (!el.isConnected) document.body.append(el);
		host = el as PkToaster;
	}
	return host;
}

function dismiss(el: HTMLElement) {
	const s = timers.get(el);
	if (s) {
		window.clearTimeout(s.timer);
		timers.delete(el);
	}
	if (el.hasAttribute("data-leaving")) return;
	el.setAttribute("data-leaving", "");
	window.setTimeout(() => {
		const parent = el.parentElement as PkToaster | null;
		el.remove();
		parent?.syncFocus();
		parent?.layout();
	}, 170);
}

const INTERACTIVE = "a, button, input, select, textarea, [role='button']";

function push(kind: Kind, title: string, opts: ToastOptions = {}) {
	const t = toaster();
	const el = document.createElement("div");
	el.className = "pk-toast";
	el.dataset.kind = kind;
	// Errors interrupt; everything else waits its turn.
	el.setAttribute("role", kind === "error" ? "alert" : "status");
	el.setAttribute("aria-atomic", "true");
	// Focusable so keyboard users can reach it and press Escape.
	el.tabIndex = 0;
	if (kind !== "default") el.insertAdjacentHTML("beforeend", ICONS[kind]);
	const body = document.createElement("div");
	const p = Object.assign(document.createElement("p"), { className: "pk-toast-title" });
	p.textContent = title;
	body.append(p);
	if (opts.description) {
		const d = Object.assign(document.createElement("p"), { className: "pk-toast-description" });
		d.textContent = opts.description;
		body.append(d);
	}
	el.append(body);
	if (opts.action) {
		const { label, onClick } = opts.action;
		const btn = Object.assign(document.createElement("button"), {
			type: "button",
			className: "pk-toast-action",
			textContent: label,
		});
		btn.addEventListener("click", () => {
			onClick();
			dismiss(el);
		});
		el.append(btn);
	}
	const ownTarget = (e: Event) => !(e.target as Element).closest?.(INTERACTIVE);
	// Mouse presses shouldn't park focus on the card (focus pauses the timers).
	el.addEventListener("mousedown", (e) => {
		if (ownTarget(e)) e.preventDefault();
	});
	el.addEventListener("click", (e) => {
		if (ownTarget(e)) dismiss(el);
	});
	el.addEventListener("keydown", (e) => {
		if (e.key !== "Escape") return;
		e.stopPropagation();
		const rest = [...t.querySelectorAll<HTMLElement>(":scope > .pk-toast:not([data-leaving])")];
		rest
			.filter((x) => x !== el)
			.at(-1)
			?.focus();
		dismiss(el);
	});
	t.append(el);
	const all = t.querySelectorAll<HTMLElement>(":scope > .pk-toast:not([data-leaving])");
	for (const old of [...all].slice(0, -5)) dismiss(old);
	t.layout();
	const duration = opts.duration ?? 3200;
	timers.set(el, {
		remaining: duration,
		started: Date.now(),
		timer: t.expanded ? 0 : window.setTimeout(() => dismiss(el), duration),
	});
	return () => dismiss(el);
}

/**
 * toast("Saved") · toast.success("Sent", { description }) · toast.error("Failed")
 * Returns a function that dismisses the toast early.
 */
export const toast = Object.assign(
	(title: string, opts?: ToastOptions) => push("default", title, opts),
	{
		success: (title: string, opts?: ToastOptions) => push("success", title, opts),
		error: (title: string, opts?: ToastOptions) => push("error", title, opts),
	},
);

if (isBrowser)
	(window as unknown as { pawkit?: object }).pawkit = {
		...(window as unknown as { pawkit?: object }).pawkit,
		toast,
	};
