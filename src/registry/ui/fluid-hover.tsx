import * as React from "react";
import { cn } from "@/registry/lib/utils";

/**
 * Fluid hover — one highlight glides between items instead of blinking at every gap.
 * Wrap any list of interactive children; mark each with `data-fluid-item`.
 */
function FluidHover({
	className,
	children,
	orientation = "vertical",
	activeValue,
	...props
}: React.ComponentProps<"div"> & {
	orientation?: "vertical" | "horizontal";
	/** If set, the highlight rests on the item with `data-value={activeValue}` when not hovering. */
	activeValue?: string;
}) {
	const root = React.useRef<HTMLDivElement>(null);
	const [box, setBox] = React.useState<{ x: number; y: number; w: number; h: number } | null>(null);
	const [visible, setVisible] = React.useState(false);
	const [gliding, setGliding] = React.useState(false);
	const timer = React.useRef<number | undefined>(undefined);

	const moveTo = React.useCallback((el: HTMLElement | null) => {
		const r = root.current;
		if (!el || !r) return false;
		const a = r.getBoundingClientRect();
		const b = el.getBoundingClientRect();
		setBox({ x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height });
		return true;
	}, []);

	const rest = React.useCallback(() => {
		window.clearTimeout(timer.current);
		const el =
			activeValue && root.current
				? ([...root.current.querySelectorAll<HTMLElement>("[data-fluid-item]")].find(
						(node) => node.dataset.value === activeValue,
					) ?? null)
				: null;
		if (el && moveTo(el)) {
			setVisible(true);
			requestAnimationFrame(() => setGliding(true));
		} else {
			setVisible(false);
			timer.current = window.setTimeout(() => setGliding(false), 350);
		}
	}, [activeValue, moveTo]);

	React.useLayoutEffect(() => {
		rest();
		return () => window.clearTimeout(timer.current);
	}, [rest]);

	const onOver = (e: React.PointerEvent | React.FocusEvent) => {
		if ("pointerType" in e && e.pointerType === "touch") return;
		const el = (e.target as HTMLElement).closest<HTMLElement>("[data-fluid-item]");
		if (!el || !root.current?.contains(el)) return;
		window.clearTimeout(timer.current);
		moveTo(el);
		if (!visible) {
			setVisible(true);
			requestAnimationFrame(() => setGliding(true));
		}
	};

	return (
		<div
			ref={root}
			data-slot="fluid-hover"
			onPointerOver={onOver}
			onFocus={onOver}
			onPointerLeave={rest}
			onBlur={(e) => {
				if (!root.current?.contains(e.relatedTarget as Node)) rest();
			}}
			className={cn(
				"relative flex",
				orientation === "vertical" ? "flex-col" : "flex-row items-center",
				className,
			)}
			{...props}
		>
			<span
				aria-hidden
				className={cn(
					"pointer-events-none absolute top-0 left-0 rounded-lg bg-fill",
					"transition-[opacity,translate,width,height] ease-spring",
					gliding ? "duration-350" : "duration-0",
					visible ? "opacity-100" : "opacity-0",
				)}
				style={
					box
						? { translate: `${box.x}px ${box.y}px`, width: box.w, height: box.h }
						: { width: 0, height: 0 }
				}
			/>
			{children}
		</div>
	);
}

function FluidItem({
	className,
	active,
	asChild,
	...props
}: React.ComponentProps<"button"> & { active?: boolean; asChild?: boolean }) {
	const cls = cn(
		"relative z-10 flex h-8 items-center gap-2 rounded-lg px-2.5 text-left text-[14px] outline-none transition-colors duration-150",
		active ? "font-medium text-fg" : "text-fg-2 hover:text-fg",
		className,
	);
	if (asChild && React.isValidElement<{ className?: string }>(props.children)) {
		return React.cloneElement(props.children, {
			"data-fluid-item": "",
			"data-value": props.value,
			className: cn(cls, props.children.props.className),
		} as React.HTMLAttributes<HTMLElement>);
	}
	return (
		<button type="button" data-fluid-item="" data-value={props.value} className={cls} {...props} />
	);
}

export { FluidHover, FluidItem };
