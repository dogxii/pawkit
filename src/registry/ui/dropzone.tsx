import { ArrowUpFromLine, Check, X } from "lucide-react";
import * as React from "react";
import { cn } from "@/registry/lib/utils";

type Upload = (file: File, onProgress: (p: number) => void, signal: AbortSignal) => Promise<void>;

interface DropzoneProps {
	/**
	 * Upload the file and report progress 0–1; honor `signal` to support Remove.
	 * Required: for demos, pass `simulateUpload`.
	 */
	upload: Upload;
	onComplete?: (file: File) => void;
	onError?: (error: unknown) => void;
	/** A dropped file that doesn't match `accept`. */
	onReject?: (file: File) => void;
	accept?: string;
	title?: React.ReactNode;
	hint?: React.ReactNode;
	/** Shown on the badge when the upload fails. */
	errorLabel?: React.ReactNode;
	/** Accessible name of the remove button. */
	removeLabel?: string;
	className?: string;
}

/** A pretend upload that only reports progress. For demos and prototypes — it sends nothing. */
const simulateUpload: Upload = (_file, onProgress, signal) =>
	new Promise((resolve, reject) => {
		let p = 0;
		const id = window.setInterval(() => {
			p = Math.min(1, p + Math.random() * 0.06 + 0.01);
			onProgress(p);
			if (p >= 1) {
				window.clearInterval(id);
				resolve();
			}
		}, 90);
		signal.addEventListener("abort", () => {
			window.clearInterval(id);
			reject(new DOMException("aborted", "AbortError"));
		});
	});

/** Same rules as `<input accept>`: ".png", "image/*", "application/pdf", comma-separated. */
function matchesAccept(file: File, accept: string) {
	const rules = accept
		.split(",")
		.map((r) => r.trim().toLowerCase())
		.filter(Boolean);
	if (!rules.length) return true;
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return rules.some((r) =>
		r.startsWith(".")
			? name.endsWith(r)
			: r.endsWith("/*")
				? type.startsWith(r.slice(0, -1))
				: type === r,
	);
}

/** Upload progress, but you watch the photo arrive — it sharpens from top to bottom. */
function Dropzone({
	upload,
	onComplete,
	onError,
	onReject,
	accept = "image/*",
	title = "Drop an image to upload",
	hint = "or browse — JPG, PNG, HEIC up to 25 MB",
	errorLabel = "Failed",
	removeLabel = "Remove",
	className,
}: DropzoneProps) {
	const input = React.useRef<HTMLInputElement>(null);
	const ctrl = React.useRef<AbortController | null>(null);
	const urlRef = React.useRef<string | null>(null);
	// Bumped on every start / reset: callbacks from an older upload are ignored.
	const run = React.useRef(0);
	const [over, setOver] = React.useState(false);
	const [state, setState] = React.useState<
		| { kind: "idle" }
		| {
				kind: "uploading" | "done" | "error";
				url: string | null;
				progress: number;
				name: string;
		  }
	>({ kind: "idle" });

	const revoke = React.useCallback(() => {
		if (urlRef.current) {
			URL.revokeObjectURL(urlRef.current);
			urlRef.current = null;
		}
	}, []);

	const reset = React.useCallback(() => {
		run.current++;
		ctrl.current?.abort();
		revoke();
		setState({ kind: "idle" });
	}, [revoke]);

	React.useEffect(
		() => () => {
			run.current++;
			ctrl.current?.abort();
			revoke();
		},
		[revoke],
	);

	const start = async (file?: File) => {
		if (!file) return;
		if (!matchesAccept(file, accept)) {
			onReject?.(file);
			return;
		}
		reset();
		const id = ++run.current;
		const current = () => id === run.current;
		const url = file.type.startsWith("image/") ? URL.createObjectURL(file) : null;
		urlRef.current = url;
		const c = new AbortController();
		ctrl.current = c;
		setState({ kind: "uploading", url, progress: 0, name: file.name });
		try {
			await upload(
				file,
				(p) => {
					if (current()) setState((s) => (s.kind === "uploading" ? { ...s, progress: p } : s));
				},
				c.signal,
			);
			if (!current()) return;
			setState((s) => (s.kind === "uploading" ? { ...s, kind: "done", progress: 1 } : s));
			onComplete?.(file);
		} catch (err) {
			if (c.signal.aborted || !current()) return;
			setState((s) => (s.kind === "uploading" ? { ...s, kind: "error" } : s));
			onError?.(err);
		}
	};

	const pct = state.kind === "idle" ? 0 : Math.round(state.progress * 100);

	return (
		<div
			data-slot="dropzone"
			className={cn(
				"relative overflow-hidden rounded-2xl bg-surface p-2 shadow-card transition-transform duration-300 ease-spring",
				over && "scale-[1.015]",
				className,
			)}
			onDragOver={(e) => {
				e.preventDefault();
				setOver(true);
			}}
			onDragLeave={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(false);
			}}
			onDrop={(e) => {
				e.preventDefault();
				setOver(false);
				start(e.dataTransfer.files[0]);
			}}
		>
			<input
				ref={input}
				type="file"
				accept={accept}
				hidden
				onChange={(e) => {
					start(e.target.files?.[0]);
					e.target.value = "";
				}}
			/>
			{state.kind === "idle" ? (
				<button
					type="button"
					onClick={() => input.current?.click()}
					className={cn(
						"flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-xl text-center",
						"bg-[radial-gradient(var(--pk-hairline)_1px,transparent_1px)] bg-size-[10px_10px] transition-colors duration-200",
						over ? "bg-accent-soft" : "hover:bg-fill/50",
					)}
				>
					<span
						className={cn(
							"grid size-10 place-items-center rounded-xl bg-surface text-fg shadow-card transition-transform duration-300 ease-spring",
							over && "-translate-y-1",
						)}
					>
						<ArrowUpFromLine className="size-4" />
					</span>
					<span className="space-y-0.5">
						<span className="block font-medium text-[14px] text-fg">{title}</span>
						<span className="block text-[12px] text-fg-3">{hint}</span>
					</span>
				</button>
			) : (
				<div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-fill">
					{state.url && (
						<>
							<img
								src={state.url}
								alt=""
								className="absolute inset-0 size-full scale-105 object-cover opacity-70 blur-xl saturate-50"
							/>
							<img
								src={state.url}
								alt={state.name}
								className="absolute inset-0 size-full object-cover transition-[mask-position] duration-150"
								style={{
									maskImage: "linear-gradient(to bottom, #000 45%, transparent 55%)",
									maskSize: "100% 220%",
									maskPosition: `0 ${100 - pct}%`,
								}}
							/>
						</>
					)}
					<div className="absolute right-2 bottom-2 left-2 flex items-center gap-2">
						<span className="min-w-0 flex-1 truncate rounded-full bg-black/35 px-2.5 py-1 font-medium text-[12px] text-white backdrop-blur-md">
							{state.name}
						</span>
						<span
							role="progressbar"
							aria-label={state.name}
							aria-valuemin={0}
							aria-valuemax={100}
							aria-valuenow={pct}
							aria-invalid={state.kind === "error" || undefined}
							className={cn(
								"grid h-6 min-w-11 place-items-center rounded-full px-2 font-medium text-[12px] tabular-nums backdrop-blur-md transition-colors duration-300",
								state.kind === "done"
									? "bg-success text-white"
									: state.kind === "error"
										? "bg-danger text-white"
										: "bg-black/35 text-white",
							)}
						>
							{state.kind === "done" ? (
								<Check className="size-3.5 animate-pk-in" />
							) : state.kind === "error" ? (
								errorLabel
							) : (
								`${pct}%`
							)}
						</span>
					</div>
					<button
						type="button"
						onClick={reset}
						aria-label={removeLabel}
						className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-black/35 text-white backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
					>
						<X className="size-3.5" />
					</button>
				</div>
			)}
		</div>
	);
}

export { Dropzone, simulateUpload };
