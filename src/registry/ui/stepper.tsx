import { Minus, Plus } from "lucide-react";
import * as React from "react";
import { cn } from "@/registry/lib/utils";

interface StepperProps {
	value: number;
	onValueChange: (value: number) => void;
	min?: number;
	max?: number;
	step?: number;
	/** Shown before the number, e.g. "Gap". */
	label?: React.ReactNode;
	className?: string;
}

/** − 24 +  — the number rolls in the direction you pressed. Hold to repeat. */
function Stepper({
	value,
	onValueChange,
	min = -Infinity,
	max = Infinity,
	step = 1,
	label,
	className,
}: StepperProps) {
	const latest = React.useRef(value);
	latest.current = value;
	const [dir, setDir] = React.useState<1 | -1 | 0>(0);
	const timer = React.useRef<number | undefined>(undefined);

	const bump = React.useCallback(
		(d: 1 | -1) => {
			const next = Math.min(max, Math.max(min, +(latest.current + d * step).toFixed(6)));
			if (next === latest.current) return false;
			setDir(d);
			latest.current = next;
			onValueChange(next);
			return true;
		},
		[max, min, step, onValueChange],
	);

	const stop = React.useCallback(() => window.clearTimeout(timer.current), []);
	const start = (d: 1 | -1) => {
		if (!bump(d)) return;
		let delay = 380;
		const tick = () => {
			if (!bump(d)) return;
			delay = Math.max(40, delay * 0.8);
			timer.current = window.setTimeout(tick, delay);
		};
		timer.current = window.setTimeout(tick, delay);
	};
	React.useEffect(() => stop, [stop]);

	const btn =
		"grid size-7 place-items-center rounded-md text-fg-2 transition-[background-color,transform] duration-150 " +
		"hover:bg-fill-hover hover:text-fg active:scale-90 disabled:pointer-events-none disabled:opacity-30";

	return (
		<div
			data-slot="stepper"
			className={cn(
				"inline-flex h-9 select-none items-center gap-1 rounded-lg bg-fill px-1",
				className,
			)}
		>
			{label && <span className="pr-1 pl-2 text-[13px] text-fg-2">{label}</span>}
			<button
				type="button"
				aria-label="Decrease"
				className={btn}
				disabled={value <= min}
				onPointerDown={(e) => {
					if (e.button === 0) start(-1);
				}}
				onPointerUp={stop}
				onPointerLeave={stop}
				onKeyDown={(e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						bump(-1);
					}
				}}
			>
				<Minus className="size-3.5" />
			</button>
			<span
				aria-live="polite"
				className="relative h-5 min-w-7 overflow-hidden text-center font-medium text-sm tabular-nums"
			>
				<span
					key={value}
					className={cn("block", dir !== 0 && "animate-[pk-roll_260ms_var(--pk-spring)]")}
					style={{ "--pk-roll-from": dir === 1 ? "60%" : "-60%" } as React.CSSProperties}
				>
					{value}
				</span>
			</span>
			<button
				type="button"
				aria-label="Increase"
				className={btn}
				disabled={value >= max}
				onPointerDown={(e) => {
					if (e.button === 0) start(1);
				}}
				onPointerUp={stop}
				onPointerLeave={stop}
				onKeyDown={(e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						bump(1);
					}
				}}
			>
				<Plus className="size-3.5" />
			</button>
		</div>
	);
}

export { Stepper };
