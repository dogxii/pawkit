import { Dialog as SheetPrimitive } from "radix-ui";
import * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetClose = SheetPrimitive.Close;
const SheetTitle = SheetPrimitive.Title;
const SheetDescription = SheetPrimitive.Description;

const damp = (d: number) => (d >= 0 ? d : -Math.log1p(-d) * 8);

function canDragFrom(target: EventTarget | null, root: HTMLElement, side: "right" | "bottom") {
	let el = target as HTMLElement | null;
	while (el && el !== root) {
		const tag = el.tagName;
		if (
			tag === "INPUT" ||
			tag === "TEXTAREA" ||
			tag === "SELECT" ||
			el.getAttribute("role") === "slider"
		)
			return false;
		if (side === "bottom" && el.scrollHeight > el.clientHeight && el.scrollTop > 0) return false;
		el = el.parentElement;
	}
	return true;
}

/**
 * A panel that slides in from the right, or rises from the bottom like an iOS sheet.
 * Drag along its axis to dismiss — pulling the other way stretches with rubber-band resistance.
 */
function SheetContent({
	side = "right",
	sound = true,
	className,
	children,
	...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
	side?: "right" | "bottom";
	sound?: boolean;
}) {
	const contentRef = React.useRef<HTMLDivElement>(null);
	const overlayRef = React.useRef<HTMLDivElement>(null);
	const closeRef = React.useRef<HTMLButtonElement>(null);
	const timerRef = React.useRef<number | undefined>(undefined);
	const drag = React.useRef<{
		id: number;
		sx: number;
		sy: number;
		last: number;
		lastT: number;
		vel: number;
		active: boolean;
	} | null>(null);

	React.useEffect(() => {
		if (sound) playSound("whoosh");
		return () => window.clearTimeout(timerRef.current);
	}, [sound]);

	const finish = (cancelled: boolean) => {
		const d = drag.current;
		drag.current = null;
		const el = contentRef.current;
		const ov = overlayRef.current;
		if (!d?.active || !el) return;

		window.clearTimeout(timerRef.current);
		const size = side === "bottom" ? el.offsetHeight : el.offsetWidth;
		const delta = d.last;
		const shouldDismiss =
			!cancelled && (delta > Math.min(120, size * 0.28) || (delta > 20 && d.vel > 0.45));

		if (shouldDismiss) {
			el.dataset.swiped = "";
			el.style.transition = "translate 180ms ease-in";
			el.style.translate = side === "bottom" ? "0 100%" : "calc(100% + 16px) 0";
			if (ov) {
				ov.dataset.swiped = "";
				ov.style.transition = "opacity 180ms ease-in";
				ov.style.opacity = "0";
			}
			timerRef.current = window.setTimeout(() => closeRef.current?.click(), 170);
		} else {
			el.style.transition = "translate 360ms var(--pk-spring)";
			el.style.translate = "0 0";
			if (ov) {
				ov.style.transition = "opacity 240ms var(--pk-ease)";
				ov.style.opacity = "";
			}
			timerRef.current = window.setTimeout(() => {
				if (!drag.current && contentRef.current) {
					contentRef.current.style.transition = "";
					contentRef.current.style.translate = "";
					if (overlayRef.current) overlayRef.current.style.transition = "";
				}
			}, 360);
		}
	};

	return (
		<SheetPrimitive.Portal>
			<SheetPrimitive.Overlay
				ref={overlayRef}
				className="fixed inset-0 z-50 bg-black/20 data-[state=closed]:animate-[pk-fade-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-fade-in_240ms_var(--pk-ease)] data-[swiped]:!animate-none dark:bg-black/50"
			/>
			<SheetPrimitive.Content
				ref={contentRef}
				data-slot="sheet"
				data-side={side}
				onPointerDown={(e) => {
					if (e.button !== 0 || !contentRef.current) return;
					if (!canDragFrom(e.target, contentRef.current, side)) return;
					drag.current = {
						id: e.pointerId,
						sx: e.clientX,
						sy: e.clientY,
						last: 0,
						lastT: performance.now(),
						vel: 0,
						active: false,
					};
				}}
				onPointerMove={(e) => {
					const d = drag.current;
					const el = contentRef.current;
					if (!d || !el || e.pointerId !== d.id) return;
					const dx = e.clientX - d.sx;
					const dy = e.clientY - d.sy;
					const main = side === "bottom" ? dy : dx;
					const cross = side === "bottom" ? dx : dy;

					if (!d.active) {
						if (Math.abs(main) < 6) return;
						if (Math.abs(cross) > Math.abs(main)) {
							drag.current = null;
							return;
						}
						d.active = true;
						el.setPointerCapture(e.pointerId);
						el.style.transition = "none";
						if (overlayRef.current) overlayRef.current.style.transition = "none";
					}

					const now = performance.now();
					const dt = Math.max(1, now - d.lastT);
					d.vel = (main - d.last) / dt;
					d.last = main;
					d.lastT = now;

					const offset = damp(main);
					el.style.translate = side === "bottom" ? `0 ${offset}px` : `${offset}px 0`;
					if (overlayRef.current) {
						const size = Math.max(1, side === "bottom" ? el.offsetHeight : el.offsetWidth);
						overlayRef.current.style.opacity = String(Math.max(0, 1 - Math.max(0, main) / size));
					}
				}}
				onPointerUp={() => finish(false)}
				onPointerCancel={() => finish(true)}
				className={cn(
					"fixed z-50 bg-surface shadow-float outline-none data-[swiped]:!animate-none",
					side === "right" &&
						"top-2 right-2 bottom-2 w-[min(380px,calc(100vw-16px))] touch-pan-y rounded-2xl p-5 data-[state=closed]:animate-[pk-sheet-right-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-sheet-right-in_380ms_var(--pk-ease)]",
					side === "bottom" &&
						"right-0 bottom-0 left-0 mx-auto max-h-[85dvh] w-full max-w-[560px] touch-pan-x rounded-t-3xl px-5 pt-2.5 pb-[max(20px,env(safe-area-inset-bottom))] data-[state=closed]:animate-[pk-sheet-up-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-sheet-up-in_400ms_var(--pk-ease)]",
					className,
				)}
				{...props}
			>
				<SheetPrimitive.Close ref={closeRef} className="hidden" tabIndex={-1} aria-hidden />
				{side === "bottom" && (
					<div
						aria-hidden
						className="mx-auto mb-4 h-1 w-9 cursor-grab rounded-full bg-fg/15 active:cursor-grabbing"
					/>
				)}
				{children}
			</SheetPrimitive.Content>
		</SheetPrimitive.Portal>
	);
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger };
