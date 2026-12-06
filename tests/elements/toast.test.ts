import { afterEach, describe, expect, mock, test } from "bun:test";
import { toast } from "../../src/elements/toast";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const dismissers: (() => void)[] = [];

afterEach(async () => {
	for (const d of dismissers.splice(0)) d();
	await sleep(200);
	document.querySelector("pk-toaster")?.remove();
});

describe("@pawkit/elements toast", () => {
	test("sets role=status / role=alert without double aria-live on pk-toaster", () => {
		dismissers.push(toast("Saved"));
		dismissers.push(toast.error("Offline"));

		const toaster = document.querySelector("pk-toaster") as HTMLElement;
		expect(toaster.hasAttribute("aria-live")).toBe(false);
		expect(toaster.getAttribute("role")).toBe("region");

		const cards = [...toaster.querySelectorAll<HTMLElement>(".pk-toast")];
		expect(cards[0].getAttribute("role")).toBe("status");
		expect(cards[1].getAttribute("role")).toBe("alert");
		expect(cards[0].tabIndex).toBe(0);
	});

	test("Escape closes a focused toast and hands focus to the previous one", async () => {
		dismissers.push(toast("First"));
		dismissers.push(toast("Second"));
		const [first, second] = [...document.querySelectorAll<HTMLElement>(".pk-toast")];

		second.focus();
		second.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
		expect(document.activeElement).toBe(first);
		await sleep(200);
		expect(document.querySelectorAll(".pk-toast")).toHaveLength(1);
	});

	test("action button runs callback and dismisses", async () => {
		const onClick = mock(() => {});
		dismissers.push(toast("Deleted", { action: { label: "Undo", onClick } }));

		const btn = document.querySelector(".pk-toast-action") as HTMLButtonElement;
		expect(btn.textContent).toBe("Undo");
		btn.click();
		expect(onClick).toHaveBeenCalledTimes(1);
		await sleep(200);
		expect(document.querySelectorAll(".pk-toast")).toHaveLength(0);
	});
});
