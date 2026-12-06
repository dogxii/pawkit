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
	// The grab handle always drags, even when the sheet is scrolled.
	if (el?.closest?.("[data-sheet-handle]")) return true;
	while (el) {
		const tag = el.tagName;
		if (
			tag === "INPUT" ||
			tag === "TEXTAREA" ||
			tag === "SELECT" ||
			el.getAttribute("role") === "slider"
		)
			return false;
		// Scrolled down? Pulling down should scroll back up, not dismiss. The sheet itself counts.
		if (side === "bottom" && el.scrollHeight > el.clientHeight && el.scrollTop > 0) return false;
		if (el === root) break;
		el = el.parentElement;
	}
	return true;
}

type Handler<E> = ((e: E) => void) | undefined;
function compose<E>(theirs: Handler<E>, ours: (e: E) => void) {
	return (e: E) => {
		theirs?.(e);
		if (!(e as { defaultPrevented?: boolean }).defaultPrevented) ours(e);
	};
}

/**
 * A panel that slides in from the right, or rises from the bottom like an iOS sheet.
 * Drag along its axis to dismiss — pulling the other way stretches with rubber-band resistance.
 * Long content scrolls inside the sheet; then, on touch, drag the handle to dismiss.
 */
function SheetContent({
	side = "right",
	sound = true,
	className,
	children,
	ref,
	onPointerDown,
	onPointerMove,
	onPointerUp,
	onPointerCancel,
	...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
	side?: "right" | "bottom";
	sound?: boolean;
}) {
	const contentRef = React.useRef<HTMLDivElement | null>(null);
	const [node, setNode] = React.useState<HTMLDivElement | null>(null);
	const overlayRef = React.useRef<HTMLDivElement>(null);
	const closeRef = React.useRef<HTMLButtonElement>(null);
	const timerRef = React.useRef<number | undefined>(undefined);
	const [scrollable, setScrollable] = React.useState(false);
	const drag = React.useRef<{
		id: number;
		sx: number;
		sy: number;
		last: number;
		lastT: number;
		vel: number;
		active: boolean;
	} | null>(null);

	// Keep our ref working even when the caller passes their own.
	const setRefs = React.useCallback(
		(el: HTMLDivElement | null) => {
			contentRef.current = el;
			setNode(el);
			if (typeof ref === "function") ref(el);
			else if (ref) ref.current = el;
		},
		[ref],
	);

	React.useEffect(() => {
		if (sound) playSound("whoosh");
		return () => window.clearTimeout(timerRef.current);
	}, [sound]);

	// A bottom sheet with overflowing content hands vertical touch pans to the browser so it
	// scrolls natively (touch-action must be set before the touch starts, so track it ahead).
	React.useLayoutEffect(() => {
		if (side !== "bottom" || !node) return;
		const check = () => setScrollable(node.scrollHeight > node.clientHeight + 1);
		const ro = new ResizeObserver(check);
		const observe = () => {
			ro.disconnect();
			ro.observe(node);
			for (const child of node.children) ro.observe(child);
			check();
		};
		observe();
		const mo = new MutationObserver(observe);
		mo.observe(node, { childList: true });
		return () => {
			ro.disconnect();
			mo.disconnect();
		};
	}, [side, node]);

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
				{...props}
				ref={setRefs}
				data-slot="sheet"
				data-side={side}
				onPointerDown={compose(onPointerDown, (e) => {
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
				})}
				onPointerMove={compose(onPointerMove, (e) => {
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
				})}
				onPointerUp={compose(onPointerUp, () => finish(false))}
				onPointerCancel={compose(onPointerCancel, () => finish(true))}
				className={cn(
					"fixed z-50 overflow-y-auto overscroll-contain bg-surface shadow-float outline-none data-[swiped]:!animate-none",
					side === "right" &&
						"top-2 right-2 bottom-2 w-[min(380px,calc(100vw-16px))] touch-pan-y rounded-2xl p-5 data-[state=closed]:animate-[pk-sheet-right-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-sheet-right-in_380ms_var(--pk-ease)]",
					side === "bottom" &&
						"right-0 bottom-0 left-0 mx-auto max-h-[85dvh] w-full max-w-[560px] rounded-t-3xl px-5 pt-2.5 pb-[max(20px,env(safe-area-inset-bottom))] data-[state=closed]:animate-[pk-sheet-up-out_200ms_ease-in_forwards] data-[state=open]:animate-[pk-sheet-up-in_400ms_var(--pk-ease)]",
					side === "bottom" && (scrollable ? "touch-pan-y" : "touch-pan-x"),
					className,
				)}
			>
				<SheetPrimitive.Close ref={closeRef} className="hidden" tabIndex={-1} aria-hidden />
				{side === "bottom" && (
					<div
						aria-hidden
						data-sheet-handle=""
						className="sticky -top-2.5 z-10 -mx-5 -mt-2.5 mb-2 flex cursor-grab touch-none justify-center bg-inherit pt-2.5 pb-2 active:cursor-grabbing"
					>
						<div className="h-1 w-9 rounded-full bg-fg/15" />
					</div>
				)}
				{children}
			</SheetPrimitive.Content>
		</SheetPrimitive.Portal>
	);
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger };
