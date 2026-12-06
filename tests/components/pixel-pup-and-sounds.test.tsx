import { afterEach, describe, expect, test } from "bun:test";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { playSound, setSoundEnabled } from "../../src/registry/lib/sounds";
import { PixelPup } from "../../src/registry/ui/pixel-pup";

const origMatchMedia = window.matchMedia;
const origAudioContext = globalThis.AudioContext;
const origLang = document.documentElement.lang;

function mockReducedMotion(matches: boolean) {
	window.matchMedia = ((query: string) => ({
		matches: query.includes("prefers-reduced-motion") ? matches : false,
		media: query,
		onchange: null,
		addEventListener: () => {},
		removeEventListener: () => {},
		addListener: () => {},
		removeListener: () => {},
		dispatchEvent: () => false,
	})) as typeof window.matchMedia;
}

afterEach(() => {
	window.matchMedia = origMatchMedia;
	globalThis.AudioContext = origAudioContext;
	document.documentElement.lang = origLang;
	setSoundEnabled(false);
});

describe("sounds", () => {
	test("playSound still plays when prefers-reduced-motion is set (audio is opt-in, not motion)", () => {
		mockReducedMotion(true);
		let started = 0;
		// Minimal AudioContext stub to observe oscillator start calls.
		class FakeAudioContext {
			state = "running";
			currentTime = 0;
			destination = {};
			resume() {}
			createOscillator() {
				return {
					type: "sine",
					frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
					connect: (n: unknown) => n,
					start: () => {
						started++;
					},
					stop() {},
				};
			}
			createGain() {
				return {
					gain: {
						setValueAtTime() {},
						linearRampToValueAtTime() {},
						exponentialRampToValueAtTime() {},
					},
					connect: (n: unknown) => n,
				};
			}
		}
		globalThis.AudioContext = FakeAudioContext as unknown as typeof AudioContext;

		playSound("tick");
		expect(started).toBe(0);

		setSoundEnabled(true); // plays toggleOn (2 tones)
		const afterEnable = started;
		expect(afterEnable).toBeGreaterThan(0);

		playSound("tick");
		expect(started).toBe(afterEnable + 1);
	});
});

describe("PixelPup", () => {
	test("default bark follows document language (zh vs en)", () => {
		mockReducedMotion(false);
		document.documentElement.lang = "en";
		const { unmount } = render(<PixelPup storageKey={false} />);
		fireEvent.click(screen.getByRole("button", { name: "Pixel pup" }), { detail: 0 });
		expect(screen.getByText("Woof!")).toBeTruthy();
		unmount();

		document.documentElement.lang = "zh-CN";
		render(<PixelPup species="cat" storageKey={false} />);
		fireEvent.click(screen.getByRole("button", { name: "Pixel cat" }), { detail: 0 });
		expect(screen.getByText("喵~")).toBeTruthy();
	});

	test("respects prefers-reduced-motion: keeps bark visible without animation and clears it", async () => {
		mockReducedMotion(true);
		document.documentElement.lang = "en";
		render(<PixelPup storageKey={false} />);
		const btn = screen.getByRole("button", { name: "Pixel pup" });
		fireEvent.click(btn, { detail: 0 });

		const bubble = screen.getByText("Woof!");
		expect(bubble.className).toContain("opacity-100");
		expect(bubble.className).not.toContain("pk-bark");

		await act(() => new Promise((r) => setTimeout(r, 950)));
		expect(screen.queryByText("Woof!")).toBeNull();
	});
});
