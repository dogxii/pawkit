import { once } from "./shared";

/*
 * Write tomorrow's HTML; this fills the gaps in today's browsers.
 *
 *   <button commandfor="hello" command="show-modal">Open</button>
 *   <dialog id="hello" class="pk-dialog" closedby="any">
 *     <h2 class="pk-dialog-title">Hi</h2>
 *     <button commandfor="hello" command="close">Done</button>
 *   </dialog>
 *
 * - Invoker commands (commandfor/command) where the browser lacks them, including
 *   custom "--commands" (a cancelable `command` event fires on the target).
 * - closedby="any" (click the backdrop to close) where the browser lacks it.
 * Animations are pure CSS (.pk-dialog).
 */

type CommandTarget = HTMLElement & {
	showModal?: () => void;
	close?: (v?: string) => void;
	requestClose?: (v?: string) => void;
	open?: boolean;
};

function run(button: HTMLButtonElement) {
	const target = document.getElementById(
		button.getAttribute("commandfor") ?? "",
	) as CommandTarget | null;
	const command = button.getAttribute("command") ?? "";
	if (!target || !command) return;
	const ev = Object.assign(new Event("command", { cancelable: true }), { command, source: button });
	target.dispatchEvent(ev);
	if (ev.defaultPrevented) return;
	switch (command) {
		case "show-modal":
			if (!target.open) target.showModal?.();
			break;
		case "close":
			if (target.open) target.close?.(button.value || undefined);
			break;
		case "request-close":
			if (target.open)
				(target.requestClose ?? target.close)?.call(target, button.value || undefined);
			break;
		case "toggle-popover":
			target.togglePopover?.();
			break;
		case "show-popover":
			if (!target.matches(":popover-open")) target.showPopover?.();
			break;
		case "hide-popover":
			if (target.matches(":popover-open")) target.hidePopover?.();
			break;
	}
}

once("dialog", () => {
	const nativeCommands = "commandForElement" in HTMLButtonElement.prototype;
	const nativeClosedBy = "closedBy" in HTMLDialogElement.prototype;
	document.addEventListener("click", (e) => {
		const t = e.target as Element | null;
		if (!t) return;
		if (!nativeCommands) {
			const b = t.closest?.("button[commandfor]");
			if (b instanceof HTMLButtonElement && !b.disabled) run(b);
		}
		if (
			!nativeClosedBy &&
			t instanceof HTMLDialogElement &&
			t.open &&
			t.getAttribute("closedby") === "any"
		) {
			const r = t.getBoundingClientRect();
			const { clientX: x, clientY: y } = e as MouseEvent;
			const outside = x < r.left || x > r.right || y < r.top || y > r.bottom;
			// Keyboard "clicks" have no coordinates; only real pointer clicks on the backdrop close it.
			if (outside && (x || y)) t.close();
		}
	});
});
