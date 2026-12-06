import { describe, expect, mock, test } from "bun:test";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Dropzone, simulateUpload } from "../../src/registry/ui/dropzone";

type Upload = React.ComponentProps<typeof Dropzone>["upload"];

/** An upload you finish by hand, recording the signal it was given. */
function manualUploads() {
	const calls: {
		file: File;
		progress: (p: number) => void;
		signal: AbortSignal;
		resolve: () => void;
		reject: (e: unknown) => void;
	}[] = [];
	const upload: Upload = (file, progress, signal) =>
		new Promise<void>((resolve, reject) => {
			calls.push({ file, progress, signal, resolve, reject });
		});
	return { calls, upload };
}

const pdf = (name: string) => new File(["%PDF"], name, { type: "application/pdf" });
const fileInput = () => document.querySelector('input[type="file"]') as HTMLInputElement;
const choose = (file: File) => fireEvent.change(fileInput(), { target: { files: [file] } });

describe("Dropzone", () => {
	test("rejects dropped files that don't match accept", () => {
		const upload = mock(simulateUpload);
		const onReject = mock((_f: File) => {});
		render(<Dropzone upload={upload} accept="image/*,.heic" onReject={onReject} />);

		const zone = document.querySelector("[data-slot=dropzone]") as HTMLElement;
		const txt = new File(["hi"], "notes.txt", { type: "text/plain" });
		fireEvent.drop(zone, { dataTransfer: { files: [txt] } });

		expect(onReject).toHaveBeenCalledWith(txt);
		expect(upload).not.toHaveBeenCalled();
	});

	test("accept matches extensions case-insensitively and exact MIME types", () => {
		const { calls, upload } = manualUploads();
		render(<Dropzone upload={upload} accept=".heic, application/pdf" />);
		const zone = document.querySelector("[data-slot=dropzone]") as HTMLElement;

		fireEvent.drop(zone, { dataTransfer: { files: [new File(["x"], "IMG_1.HEIC")] } });
		expect(calls).toHaveLength(1);
		fireEvent.drop(zone, { dataTransfer: { files: [pdf("a.pdf")] } });
		expect(calls).toHaveLength(2);
	});

	test("reports progress accessibly and finishes", async () => {
		const { calls, upload } = manualUploads();
		const onComplete = mock((_f: File) => {});
		render(<Dropzone upload={upload} accept="" onComplete={onComplete} />);

		choose(pdf("report.pdf"));
		act(() => calls[0].progress(0.42));
		const bar = screen.getByRole("progressbar", { name: "report.pdf" });
		expect(bar.getAttribute("aria-valuenow")).toBe("42");

		await act(async () => calls[0].resolve());
		expect(onComplete).toHaveBeenCalledTimes(1);
		expect(bar.getAttribute("aria-valuenow")).toBe("100");
	});

	test("a stale upload can't touch the current one", async () => {
		const { calls, upload } = manualUploads();
		const onComplete = mock((_f: File) => {});
		render(<Dropzone upload={upload} accept="" onComplete={onComplete} />);

		choose(pdf("old.pdf"));
		choose(pdf("new.pdf"));
		expect(calls[0].signal.aborted).toBe(true);

		// The first upload ignores its signal and keeps reporting, then "succeeds".
		act(() => calls[0].progress(0.9));
		await act(async () => calls[0].resolve());

		const bar = screen.getByRole("progressbar", { name: "new.pdf" });
		expect(bar.getAttribute("aria-valuenow")).toBe("0");
		expect(onComplete).not.toHaveBeenCalled();

		await act(async () => calls[1].resolve());
		expect(onComplete).toHaveBeenCalledTimes(1);
		expect(onComplete.mock.calls[0][0].name).toBe("new.pdf");
	});

	test("Remove aborts the upload and returns to idle; labels are configurable", async () => {
		const { calls, upload } = manualUploads();
		const onError = mock(() => {});
		render(
			<Dropzone
				upload={upload}
				accept=""
				onError={onError}
				removeLabel="移除"
				errorLabel="失败"
				title="拖进来"
			/>,
		);

		choose(pdf("a.pdf"));
		fireEvent.click(screen.getByRole("button", { name: "移除" }));
		expect(calls[0].signal.aborted).toBe(true);
		await act(async () => calls[0].reject(new DOMException("aborted", "AbortError")));
		expect(onError).not.toHaveBeenCalled();
		expect(screen.getByText("拖进来")).toBeTruthy();

		choose(pdf("b.pdf"));
		await act(async () => calls[1].reject(new Error("500")));
		expect(onError).toHaveBeenCalledTimes(1);
		expect(screen.getByText("失败")).toBeTruthy();
	});

	test("simulateUpload reports progress up to 1 and honors abort", async () => {
		const seen: number[] = [];
		await simulateUpload(pdf("x.pdf"), (p) => seen.push(p), new AbortController().signal);
		expect(seen.at(-1)).toBe(1);

		const c = new AbortController();
		const pending = simulateUpload(pdf("x.pdf"), () => {}, c.signal);
		c.abort();
		await expect(pending).rejects.toThrow("aborted");
	});

	test("waits for the caller's upload: no hidden fake default", async () => {
		const { calls, upload } = manualUploads();
		render(<Dropzone upload={upload} accept="" />);
		choose(pdf("a.pdf"));
		await waitFor(() => expect(calls).toHaveLength(1));
	});
});
