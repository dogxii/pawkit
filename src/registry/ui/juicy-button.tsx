import type * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";

const COLORS = {
	green: ["#5fd35a", "#3fb43c", "#2a8a2e"],
	blue: ["#5aaeff", "#2f8cf0", "#1d63b8"],
	orange: ["#ffb347", "#ff8f1f", "#c76110"],
	pink: ["#ff8fc4", "#f2619f", "#b83a73"],
	purple: ["#a98bff", "#7f5cf0", "#5638b8"],
	gray: ["#f4f4f6", "#dcdce2", "#a9a9b3"],
} as const;

interface JuicyButtonProps extends React.ComponentProps<"button"> {
	color?: keyof typeof COLORS;
	size?: "md" | "lg";
	/** Plays a soft pop if PawKit sounds are enabled. */
	sound?: boolean;
}

/**
 * A game-UI button built from layers: a deep edge, a glossy body, a highlight stripe.
 * Hover lifts it, press sinks it all the way down.
 */
function JuicyButton({
	color = "green",
	size = "md",
	sound = true,
	className,
	children,
	onPointerDown,
	style,
	...props
}: JuicyButtonProps) {
	const [top, mid, edge] = COLORS[color];
	const dark = color === "gray";
	const depth = size === "lg" ? 6 : 5;
	return (
		<button
			type="button"
			data-slot="juicy-button"
			onPointerDown={(e) => {
				if (sound) playSound("pop");
				onPointerDown?.(e);
			}}
			className={cn(
				"group/jb relative inline-flex select-none rounded-[14px] outline-offset-4 disabled:pointer-events-none disabled:opacity-50",
				className,
			)}
			style={{ paddingBottom: depth, ...style } as React.CSSProperties}
			{...props}
		>
			{/* edge */}
			<span aria-hidden className="absolute inset-0 rounded-[14px]" style={{ background: edge }} />
			{/* body */}
			<span
				className={cn(
					"relative flex items-center gap-2 rounded-[14px] font-extrabold tracking-wide",
					"transition-transform duration-150 ease-spring group-hover/jb:-translate-y-0.5 group-active/jb:translate-y-(--jb-depth) group-active/jb:duration-75",
					size === "lg" ? "h-14 px-7 text-[18px]" : "h-11 px-5 text-[15px]",
					"[&_svg]:size-5 [&_svg]:drop-shadow-[0_1px_0_rgb(0_0_0/.15)]",
				)}
				style={
					{
						background: `linear-gradient(${top}, ${mid})`,
						color: dark ? "#3a3a44" : "#fff",
						textShadow: dark ? "none" : `0 1.5px 0 ${edge}`,
						"--jb-depth": `${depth}px`,
					} as React.CSSProperties
				}
			>
				<span
					aria-hidden
					className="pointer-events-none absolute top-[3px] right-2.5 left-2.5 h-[38%] rounded-t-[11px] rounded-b-[6px] bg-white/25"
				/>
				<span className="relative flex items-center gap-2">{children}</span>
			</span>
		</button>
	);
}

export { JuicyButton };
