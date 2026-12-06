import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { SegmentedControl } from "../../src/registry/ui/segmented-control";

function Controlled({ initial = "day" }: { initial?: "day" | "week" | "month" }) {
	const [value, setValue] = React.useState<"day" | "week" | "month">(initial);
	return (
		<SegmentedControl
			aria-label="Range"
			value={value}
			onValueChange={setValue}
			sound={false}
			options={[
				{ value: "day", label: "Day" },
				{ value: "week", label: "Week" },
				{ value: "month", label: "Month" },
			]}
		/>
	);
}

describe("SegmentedControl", () => {
	test("renders a radiogroup with roaming tabIndex and selects on click", () => {
		render(<Controlled />);
		const day = screen.getByRole("radio", { name: "Day" });
		const week = screen.getByRole("radio", { name: "Week" });
		const month = screen.getByRole("radio", { name: "Month" });

		expect(day.getAttribute("aria-checked")).toBe("true");
		expect(day.tabIndex).toBe(0);
		expect(week.tabIndex).toBe(-1);

		fireEvent.click(month);
		expect(month.getAttribute("aria-checked")).toBe("true");
		expect(month.tabIndex).toBe(0);
		expect(day.tabIndex).toBe(-1);
	});

	test("ArrowLeft and ArrowRight move selection, wrap around, and move focus", () => {
		render(<Controlled initial="day" />);
		const group = screen.getByRole("radiogroup", { name: "Range" });
		const day = screen.getByRole("radio", { name: "Day" });
		const week = screen.getByRole("radio", { name: "Week" });
		const month = screen.getByRole("radio", { name: "Month" });

		day.focus();
		fireEvent.keyDown(group, { key: "ArrowRight" });
		expect(week.getAttribute("aria-checked")).toBe("true");
		expect(document.activeElement).toBe(week);

		fireEvent.keyDown(group, { key: "ArrowRight" });
		expect(month.getAttribute("aria-checked")).toBe("true");
		expect(document.activeElement).toBe(month);

		// Wraps forward to Day
		fireEvent.keyDown(group, { key: "ArrowRight" });
		expect(day.getAttribute("aria-checked")).toBe("true");
		expect(document.activeElement).toBe(day);

		// Wraps backward to Month
		fireEvent.keyDown(group, { key: "ArrowLeft" });
		expect(month.getAttribute("aria-checked")).toBe("true");
		expect(document.activeElement).toBe(month);
	});

	test("accepts plain string options", () => {
		const onValueChange = mock((_v: string) => {});
		render(
			<SegmentedControl
				value="S"
				onValueChange={onValueChange}
				options={["S", "M", "L"] as const}
				sound={false}
			/>,
		);
		fireEvent.click(screen.getByRole("radio", { name: "L" }));
		expect(onValueChange).toHaveBeenCalledWith("L");
	});
});
