import { Minus, Plus } from "lucide-react";
import * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";
import { RollingNumber } from "@/registry/ui/rolling-number";

interface StepperProps {
	value: number;
	onValueChange: (value: number) => void;
	min?: number;
	max?: number;
	step?: number;
	/** Shown before the number, e.g. "Gap". */
	label?: React.ReactNode;
	sound?: boolean;
	/** Accessible names of the − and + buttons. */
	decreaseLabel?: string;
	increaseLabel?: string;
	className?: string;
}

/** − 24 +  — each changed digit rolls in place. Hold to repeat, faster and faster. */
function Stepper({
	value,
	onValueChange,
	min = -Infinity,
	max = Infinity,
	step = 1,
	label,
	sound = true,
	decreaseLabel = "Decrease",
	increaseLabel = "Increase",
	className,
}: StepperProps) {
	const latest = React.useRef(value);
	latest.current = value;
	const timer = React.useRef<number | undefined>(undefined);

	const bump = React.useCallback(
		(d: 1 | -1) => {
			const next = Math.min(max, Math.max(min, +(latest.current + d * step).toFixed(6)));
			if (next === latest.current) return false;
			latest.current = next;
			if (sound) playSound("tick");
			onValueChange(next);
			return true;
		},
		[max, min, step, sound, onValueChange],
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
				aria-label={decreaseLabel}
				className={btn}
				disabled={value <= min}
				onPointerDown={(e) => {
					if (e.button === 0) start(-1);
				}}
				onPointerUp={stop}
				onPointerLeave={stop}
				onPointerCancel={stop}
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
				className="grid min-w-7 place-items-center px-0.5 font-medium text-sm"
			>
				<RollingNumber value={value} format={{ useGrouping: false }} />
			</span>
			<button
				type="button"
				aria-label={increaseLabel}
				className={btn}
				disabled={value >= max}
				onPointerDown={(e) => {
					if (e.button === 0) start(1);
				}}
				onPointerUp={stop}
				onPointerLeave={stop}
				onPointerCancel={stop}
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
