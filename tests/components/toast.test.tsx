import { afterEach, describe, expect, mock, test } from "bun:test";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Toaster, toast } from "../../src/registry/ui/toast";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const ids: number[] = [];
const show = (fn: () => number) => {
	let id = 0;
	act(() => {
		id = fn();
	});
	ids.push(id);
	return id;
};

// The toast store is module-level: clear it between tests.
afterEach(async () => {
	act(() => {
		for (const id of ids.splice(0)) toast.dismiss(id);
	});
	await act(() => sleep(220));
});

describe("Toast", () => {
	test("each toast is its own live region; errors use role=alert", () => {
		render(<Toaster />);
		show(() => toast("Saved"));
		show(() => toast.error("Offline"));

		const region = screen.getByRole("region", { name: "Notifications" });
		expect(region.hasAttribute("aria-live")).toBe(false);
		expect(screen.getByRole("status").textContent).toContain("Saved");
		expect(screen.getByRole("alert").textContent).toContain("Offline");
	});

	test("Toaster label is configurable", () => {
		render(<Toaster label="通知" />);
		expect(screen.getByRole("region", { name: "通知" })).toBeTruthy();
	});

	test("a focused toast closes on Escape", async () => {
		render(<Toaster />);
		show(() => toast("Saved"));
		const card = screen.getByRole("status");
		expect(card.tabIndex).toBe(0);

		act(() => card.focus());
		fireEvent.keyDown(card, { key: "Escape" });
		await waitFor(() => expect(screen.queryByRole("status")).toBeNull());
	});

	test("Escape hands focus to the next toast", async () => {
		render(<Toaster />);
		show(() => toast("First"));
		show(() => toast("Second"));
		const [first, second] = screen.getAllByRole("status");

		act(() => second.focus());
		fireEvent.keyDown(second, { key: "Escape" });
		expect(document.activeElement).toBe(first);
	});

	test("the action button runs and dismisses; it doesn't count as a tap on the card", async () => {
		const onClick = mock(() => {});
		render(<Toaster />);
		show(() => toast("Moved to Trash", { action: { label: "Undo", onClick } }));

		const undo = screen.getByRole("button", { name: "Undo" });
		fireEvent.pointerDown(undo, { button: 0, pointerId: 1 });
		fireEvent.pointerUp(undo, { button: 0, pointerId: 1 });
		// The press alone left the toast in place (no `leaving` state yet)…
		expect(screen.getByRole("status").hasAttribute("data-leaving")).toBe(false);

		fireEvent.click(undo);
		expect(onClick).toHaveBeenCalledTimes(1);
		await waitFor(() => expect(screen.queryByRole("status")).toBeNull());
	});

	test("a tap on the card dismisses it, while a right-click does not", async () => {
		render(<Toaster />);
		show(() => toast("Saved"));
		const card = screen.getByRole("status");
		fireEvent.pointerDown(card, { button: 2, pointerId: 1 });
		fireEvent.pointerUp(card, { button: 2, pointerId: 1 });
		expect(card.hasAttribute("data-leaving")).toBe(false);

		fireEvent.pointerDown(card, { button: 0, pointerId: 1 });
		fireEvent.pointerUp(card, { button: 0, pointerId: 1 });
		await waitFor(() => expect(screen.queryByRole("status")).toBeNull());
	});

	test("hover pauses the timer; leaving resumes it", async () => {
		render(<Toaster />);
		const region = screen.getByRole("region");
		fireEvent.pointerEnter(region);
		show(() => toast("Saved", { duration: 60 }));

		await act(() => sleep(150));
		expect(screen.getByRole("status")).toBeTruthy();

		fireEvent.pointerLeave(region);
		await waitFor(() => expect(screen.queryByRole("status")).toBeNull(), { timeout: 1500 });
	});

	test("focus pauses the timer, and removing the focused toast un-pauses the rest", async () => {
		render(<Toaster />);
		show(() => toast("Keep", { duration: 80 }));
		show(() => toast("Focus me", { duration: 80 }));
		const [keep, focused] = screen.getAllByRole("status");
		expect(keep.textContent).toContain("Keep");

		act(() => focused.focus());
		await act(() => sleep(200));
		expect(screen.getAllByRole("status")).toHaveLength(2);

		// Dismiss without moving focus anywhere (like a click elsewhere removing it).
		act(() => toast.dismiss(ids[1]));
		await waitFor(() => expect(screen.queryAllByRole("status")).toHaveLength(0), {
			timeout: 2000,
		});
	});
});
