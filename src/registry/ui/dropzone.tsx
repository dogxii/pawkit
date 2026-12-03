import { ArrowUpFromLine, Check, X } from "lucide-react";
import * as React from "react";
import { cn } from "@/registry/lib/utils";

type Upload = (file: File, onProgress: (p: number) => void, signal: AbortSignal) => Promise<void>;

interface DropzoneProps {
	/** Upload the file and report progress 0–1. Without it, a fake upload runs (handy for demos). */
	upload?: Upload;
	onComplete?: (file: File) => void;
	onError?: (error: unknown) => void;
	accept?: string;
	title?: React.ReactNode;
	hint?: React.ReactNode;
	className?: string;
}

const fakeUpload: Upload = (_file, onProgress, signal) =>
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

/** Upload progress, but you watch the photo arrive — it sharpens from top to bottom. */
function Dropzone({
	upload = fakeUpload,
	onComplete,
	onError,
	accept = "image/*",
	title = "Drop an image to upload",
	hint = "or browse — JPG, PNG, HEIC up to 25 MB",
	className,
}: DropzoneProps) {
	const input = React.useRef<HTMLInputElement>(null);
	const ctrl = React.useRef<AbortController | null>(null);
	const urlRef = React.useRef<string | null>(null);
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
		ctrl.current?.abort();
		revoke();
		setState({ kind: "idle" });
	}, [revoke]);

	React.useEffect(
		() => () => {
			ctrl.current?.abort();
			revoke();
		},
		[revoke],
	);

	const start = async (file?: File) => {
		if (!file) return;
		reset();
		const url = file.type.startsWith("image/") ? URL.createObjectURL(file) : null;
		urlRef.current = url;
		const c = new AbortController();
		ctrl.current = c;
		setState({ kind: "uploading", url, progress: 0, name: file.name });
		try {
			await upload(
				file,
				(p) => setState((s) => (s.kind === "uploading" ? { ...s, progress: p } : s)),
				c.signal,
			);
			setState((s) => (s.kind === "uploading" ? { ...s, kind: "done", progress: 1 } : s));
			onComplete?.(file);
		} catch (err) {
			if (c.signal.aborted) return;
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
								"Failed"
							) : (
								`${pct}%`
							)}
						</span>
					</div>
					<button
						type="button"
						onClick={reset}
						aria-label="Remove"
						className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-black/35 text-white backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
					>
						<X className="size-3.5" />
					</button>
				</div>
			)}
		</div>
	);
}

export { Dropzone };
