import { Base, define, itemValue, SELECTED } from "./shared";

/**
 * <pk-segmented> — a pill (or underline) glides to the selected item.
 *
 * Links: mark the current one with aria-current="page"; the element only draws the indicator.
 * Buttons: the element manages selection (radio group, or tabs with role="tablist"),
 * handles arrow keys, toggles panels named by aria-controls, and fires `change`.
 *
 *   <pk-segmented aria-label="Range">
 *     <button data-active>Day</button><button>Week</button><button>Month</button>
 *   </pk-segmented>
 */
export class PkSegmented extends Base {
	#indicator = Object.assign(document.createElement("span"), { className: "pk-indicator" });
	#ro = new ResizeObserver(() => this.#measure());
	#mo = new MutationObserver((records) => {
		if (records.some((r) => r.type === "childList")) this.#syncItems();
		this.#measure();
	});
	#raf = 0;

	get items(): HTMLElement[] {
		return [...this.children].filter(
			(c): c is HTMLElement => c instanceof HTMLElement && c !== this.#indicator,
		);
	}

	get selected(): HTMLElement | undefined {
		return this.items.find((i) => i.matches(SELECTED));
	}

	get value(): string | undefined {
		const s = this.selected;
		return s ? itemValue(s) : undefined;
	}

	set value(v: string | undefined) {
		const el = this.items.find((i) => itemValue(i) === v);
		if (el) this.#select(el, false);
	}

	/** Buttons get managed selection; links navigate on their own. */
	get #managed() {
		const items = this.items;
		return items.length > 0 && items.every((i) => i instanceof HTMLButtonElement);
	}

	get #tabs() {
		return this.getAttribute("role") === "tablist";
	}

	#syncItems() {
		if (this.#managed) {
			for (const i of this.items) {
				(i as HTMLButtonElement).type = "button";
				i.setAttribute("role", this.#tabs ? "tab" : "radio");
			}
		}
		for (const i of this.items) this.#ro.observe(i);
	}

	connectedCallback() {
		this.#indicator.setAttribute("aria-hidden", "true");
		if (this.#indicator.parentNode !== this) this.prepend(this.#indicator);
		this.#ro.observe(this);
		this.#syncItems();
		if (this.#managed) {
			if (!this.#tabs) this.setAttribute("role", "radiogroup");
			this.#select(this.selected ?? this.items[0], false);
			this.addEventListener("click", this.#onClick);
			this.addEventListener("keydown", this.#onKey);
		}
		this.#mo.observe(this, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ["aria-current", "aria-checked", "aria-selected", "data-active"],
		});
		this.#measure();
		this.#raf = requestAnimationFrame(() => {
			this.#raf = requestAnimationFrame(() => this.setAttribute("data-ready", ""));
		});
	}

	disconnectedCallback() {
		this.#ro.disconnect();
		this.#mo.disconnect();
		cancelAnimationFrame(this.#raf);
		this.removeAttribute("data-ready");
		this.removeEventListener("click", this.#onClick);
		this.removeEventListener("keydown", this.#onKey);
	}

	#measure() {
		const el = this.selected;
		const s = this.#indicator.style;
		if (!el) {
			s.opacity = "0";
			return;
		}
		s.opacity = "";
		s.translate = `${el.offsetLeft}px 0`;
		s.width = `${el.offsetWidth}px`;
		this.setAttribute("data-measured", "");
	}

	#select(el: HTMLElement | undefined, notify: boolean) {
		if (!el) return;
		const attr = this.#tabs ? "aria-selected" : "aria-checked";
		const changed = el !== this.selected;
		for (const i of this.items) {
			const on = i === el;
			i.setAttribute(attr, String(on));
			i.removeAttribute("data-active");
			i.tabIndex = on ? 0 : -1;
			const panel = i.getAttribute("aria-controls");
			if (panel) {
				const p = document.getElementById(panel);
				if (p) p.hidden = !on;
			}
		}
		this.#measure();
		if (notify && changed) this.dispatchEvent(new Event("change", { bubbles: true }));
	}

	#onClick = (e: Event) => {
		const el = (e.target as Element).closest("button");
		if (el && el.parentElement === this) this.#select(el, true);
	};

	#onKey = (e: KeyboardEvent) => {
		const items = this.items.filter((i) => !(i as HTMLButtonElement).disabled);
		const i = items.indexOf(this.selected as HTMLElement);
		const next =
			e.key === "ArrowRight" || e.key === "ArrowDown"
				? items[(i + 1) % items.length]
				: e.key === "ArrowLeft" || e.key === "ArrowUp"
					? items[(i - 1 + items.length) % items.length]
					: e.key === "Home"
						? items[0]
						: e.key === "End"
							? items[items.length - 1]
							: undefined;
		if (!next) return;
		e.preventDefault();
		this.#select(next, true);
		next.focus();
	};
}

define("pk-segmented", PkSegmented);
