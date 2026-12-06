import { describe, expect, mock, test } from "bun:test";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import * as React from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "../../src/registry/ui/sheet";

function Harness({
	side = "right",
	onOpenChange = () => {},
	...contentProps
}: {
	side?: "right" | "bottom";
	onOpenChange?: (open: boolean) => void;
} & Partial<React.ComponentProps<typeof SheetContent>>) {
	return (
		<Sheet open onOpenChange={onOpenChange}>
			<SheetContent side={side} sound={false} {...contentProps}>
				<SheetTitle>Settings</SheetTitle>
				<SheetDescription>Changes apply right away.</SheetDescription>
				<input aria-label="Name" />
			</SheetContent>
		</Sheet>
	);
}

// happy-dom has no layout, so sizes are 0 and any drag past the 6px slop counts as far enough.
function drag(el: Element, from: [number, number], to: [number, number]) {
	fireEvent.pointerDown(el, { button: 0, pointerId: 1, clientX: from[0], clientY: from[1] });
	fireEvent.pointerMove(el, { pointerId: 1, clientX: to[0], clientY: to[1] });
	fireEvent.pointerUp(el, { pointerId: 1, clientX: to[0], clientY: to[1] });
}

describe("Sheet", () => {
	test("dragging a right sheet to the right dismisses it", async () => {
		const onOpenChange = mock((_open: boolean) => {});
		render(<Harness onOpenChange={onOpenChange} />);
		const dialog = screen.getByRole("dialog");
		drag(screen.getByText("Settings"), [10, 10], [210, 12]);
		expect(dialog.hasAttribute("data-swiped")).toBe(true);
		await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
	});

	test("dragging from inside an input doesn't dismiss", async () => {
		const onOpenChange = mock((_open: boolean) => {});
		render(<Harness onOpenChange={onOpenChange} />);
		drag(screen.getByLabelText("Name"), [10, 10], [210, 12]);
		await act(() => new Promise((r) => setTimeout(r, 250)));
		expect(onOpenChange).not.toHaveBeenCalled();
	});

	test("a bottom sheet dismisses when dragged down from the handle", async () => {
		const onOpenChange = mock((_open: boolean) => {});
		render(<Harness side="bottom" onOpenChange={onOpenChange} />);
		const handle = document.querySelector("[data-sheet-handle]");
		expect(handle).toBeTruthy();
		drag(handle as Element, [10, 10], [12, 200]);
		await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
	});

	test("a scrolled bottom sheet scrolls back instead of dismissing (except from the handle)", async () => {
		const onOpenChange = mock((_open: boolean) => {});
		render(<Harness side="bottom" onOpenChange={onOpenChange} />);
		const dialog = screen.getByRole("dialog");
		// Fake an overflowing, scrolled sheet.
		Object.defineProperty(dialog, "scrollHeight", { configurable: true, value: 900 });
		Object.defineProperty(dialog, "clientHeight", { configurable: true, value: 400 });
		Object.defineProperty(dialog, "scrollTop", { configurable: true, value: 120 });

		drag(screen.getByText("Settings"), [10, 10], [12, 200]);
		await act(() => new Promise((r) => setTimeout(r, 250)));
		expect(onOpenChange).not.toHaveBeenCalled();

		drag(document.querySelector("[data-sheet-handle]") as Element, [10, 10], [12, 200]);
		await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
	});

	test("long content can scroll: the sheet is a scroll container", () => {
		render(<Harness side="bottom" />);
		expect(screen.getByRole("dialog").className).toContain("overflow-y-auto");
	});

	test("caller's ref and pointer handlers are composed, not replacing the drag logic", async () => {
		const ref = React.createRef<HTMLDivElement>();
		const onPointerDown = mock(() => {});
		const onOpenChange = mock((_open: boolean) => {});
		render(<Harness ref={ref} onPointerDown={onPointerDown} onOpenChange={onOpenChange} />);

		expect(ref.current).toBe(screen.getByRole("dialog"));
		drag(screen.getByText("Settings"), [10, 10], [210, 12]);
		expect(onPointerDown).toHaveBeenCalledTimes(1);
		await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
	});

	test("a caller can opt out of dragging with preventDefault", async () => {
		const onOpenChange = mock((_open: boolean) => {});
		render(<Harness onPointerDown={(e) => e.preventDefault()} onOpenChange={onOpenChange} />);
		drag(screen.getByText("Settings"), [10, 10], [210, 12]);
		await act(() => new Promise((r) => setTimeout(r, 250)));
		expect(onOpenChange).not.toHaveBeenCalled();
	});
});
