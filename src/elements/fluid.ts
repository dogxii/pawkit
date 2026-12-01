import { Base, define, SELECTED } from "./shared";

/**
 * <pk-fluid> — one highlight glides between items instead of blinking at every gap.
 * Items are the direct children, or any descendants marked [data-fluid-item].
 * With `rest`, the highlight settles on the current item (aria-current, data-active…) when idle.
 *
 *   <pk-fluid><a href="/blog">Blog</a><a href="/projects">Projects</a></pk-fluid>
 */
export class PkFluid extends Base {
	#hl = Object.assign(document.createElement("span"), { className: "pk-fluid-highlight" });
	#timer = 0;

	connectedCallback() {
		this.#hl.setAttribute("aria-hidden", "true");
		if (this.#hl.parentNode !== this) this.prepend(this.#hl);
		this.addEventListener("pointerover", this.#onOver);
		this.addEventListener("focusin", this.#onOver);
		this.addEventListener("pointerleave", this.#rest);
		this.addEventListener("focusout", this.#onOut);
		this.#rest();
	}

	disconnectedCallback() {
		this.removeEventListener("pointerover", this.#onOver);
		this.removeEventListener("focusin", this.#onOver);
		this.removeEventListener("pointerleave", this.#rest);
		this.removeEventListener("focusout", this.#onOut);
		clearTimeout(this.#timer);
	}

	#item(target: EventTarget | null): HTMLElement | null {
		if (!(target instanceof Element) || target === this.#hl) return null;
		const marked = target.closest<HTMLElement>("[data-fluid-item]");
		if (marked && this.contains(marked)) return marked;
		if (this.querySelector("[data-fluid-item]")) return null;
		let el: Element | null = target;
		while (el && el.parentElement !== this) el = el.parentElement;
		return el instanceof HTMLElement && el !== this.#hl ? el : null;
	}

	#move(el: HTMLElement) {
		const a = this.getBoundingClientRect();
		const b = el.getBoundingClientRect();
		const s = this.#hl.style;
		s.translate = `${b.left - a.left}px ${b.top - a.top}px`;
		s.width = `${b.width}px`;
		s.height = `${b.height}px`;
	}

	#show(el: HTMLElement) {
		clearTimeout(this.#timer);
		this.#move(el);
		if (!this.hasAttribute("data-visible")) {
			this.setAttribute("data-visible", "");
			requestAnimationFrame(() => this.setAttribute("data-gliding", ""));
		}
	}

	#onOver = (e: Event) => {
		if (e.type === "pointerover" && (e as PointerEvent).pointerType === "touch") return;
		const el = this.#item(e.target);
		if (el) this.#show(el);
	};

	#onOut = (e: FocusEvent) => {
		if (!this.contains(e.relatedTarget as Node)) this.#rest();
	};

	#rest = () => {
		const current = this.hasAttribute("rest")
			? [...this.querySelectorAll<HTMLElement>(SELECTED)].find((el) => el !== this.#hl)
			: undefined;
		if (current) return this.#show(this.#item(current) ?? current);
		this.removeAttribute("data-visible");
		clearTimeout(this.#timer);
		this.#timer = window.setTimeout(() => this.removeAttribute("data-gliding"), 350);
	};
}

define("pk-fluid", PkFluid);
