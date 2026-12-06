import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { Tuner, TunerNumber, TunerSection, TunerToggle } from "../../src/registry/ui/tuner";

function ControlledTuner({
	defaultOpen = true,
	onReset,
}: {
	defaultOpen?: boolean;
	onReset?: () => void;
}) {
	const [gap, setGap] = React.useState(12);
	const [snap, setSnap] = React.useState(true);
	return (
		<Tuner
			title="Layout"
			defaultOpen={defaultOpen}
			onReset={onReset}
			resetLabel="重置"
			toggleLabel="折叠"
		>
			<TunerSection title="Spacing">
				<TunerNumber label="Gap" value={gap} onChange={setGap} min={0} max={40} step={2} />
				<TunerToggle label="Snap" value={snap} onChange={setSnap} onText="开" offText="关" />
			</TunerSection>
		</Tuner>
	);
}

describe("Tuner", () => {
	test("collapsing toggles aria-expanded and makes the body inert", () => {
		render(<ControlledTuner />);
		const toggle = screen.getByRole("button", { name: "折叠" });
		const bodyId = toggle.getAttribute("aria-controls");
		expect(bodyId).toBeTruthy();
		const body = document.getElementById(bodyId as string) as HTMLElement;

		expect(toggle.getAttribute("aria-expanded")).toBe("true");
		expect(body.hasAttribute("inert")).toBe(false);

		fireEvent.click(toggle);
		expect(toggle.getAttribute("aria-expanded")).toBe("false");
		expect(body.hasAttribute("inert")).toBe(true);
	});

	test("TunerNumber input is labelled and supports typing, clamping, and Arrow keys", () => {
		render(<ControlledTuner />);
		const input = screen.getByLabelText("Gap") as HTMLInputElement;
		expect(input.value).toBe("12");

		fireEvent.keyDown(input, { key: "ArrowUp" });
		expect(input.value).toBe("14");

		fireEvent.keyDown(input, { key: "ArrowUp", shiftKey: true });
		expect(input.value).toBe("34");

		// Clamped at max (40)
		fireEvent.keyDown(input, { key: "ArrowUp", shiftKey: true });
		expect(input.value).toBe("40");

		fireEvent.focus(input);
		fireEvent.change(input, { target: { value: "-5" } });
		fireEvent.blur(input);
		expect(input.value).toBe("0");
	});

	test("TunerToggle switches state and uses custom labels; reset button calls onReset", () => {
		const onReset = mock(() => {});
		render(<ControlledTuner onReset={onReset} />);

		const sw = screen.getByRole("switch");
		expect(sw.getAttribute("aria-checked")).toBe("true");
		expect(sw.textContent).toContain("开");

		fireEvent.click(sw);
		expect(sw.getAttribute("aria-checked")).toBe("false");
		expect(sw.textContent).toContain("关");

		fireEvent.click(screen.getByRole("button", { name: "重置" }));
		expect(onReset).toHaveBeenCalledTimes(1);
	});
});
