import { CircleAlert, CircleCheck } from "lucide-react";
import * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";

type ToastKind = "default" | "success" | "error";

export interface ToastOptions {
	description?: React.ReactNode;
	/** ms; default 3200. */
	duration?: number;
	/** One small button, e.g. Undo. Clicking it runs onClick and dismisses the toast. */
	action?: { label: React.ReactNode; onClick: () => void };
}

interface ToastItem {
	id: number;
	title: React.ReactNode;
	description?: React.ReactNode;
	action?: ToastOptions["action"];
	kind: ToastKind;
	leaving?: boolean;
}

const EMPTY: ToastItem[] = [];
let items: ToastItem[] = [];
let seq = 0;
// Timers pause while the stack is hovered or holds keyboard focus.
const pausedBy = { hover: false, focus: false };
const timers = new Map<number, { remaining: number; started: number; timer: number }>();
const listeners = new Set<() => void>();
const emit = () => {
	for (const l of listeners) l();
};

function dismiss(id: number) {
	const s = timers.get(id);
	if (s) {
		window.clearTimeout(s.timer);
		timers.delete(id);
	}
	if (!items.some((t) => t.id === id && !t.leaving)) return;
	items = items.map((t) => (t.id === id ? { ...t, leaving: true } : t));
	emit();
	window.setTimeout(() => {
		items = items.filter((t) => t.id !== id);
		emit();
	}, 200);
}

const isPaused = () => pausedBy.hover || pausedBy.focus;

function setPaused(reason: keyof typeof pausedBy, value: boolean) {
	const was = isPaused();
	pausedBy[reason] = value;
	const pause = isPaused();
	if (pause === was || typeof window === "undefined") return;
	const now = Date.now();
	for (const [id, s] of timers) {
		if (pause) {
			window.clearTimeout(s.timer);
			s.timer = 0;
			s.remaining = Math.max(600, s.remaining - (now - s.started));
		} else if (!s.timer) {
			s.started = now;
			s.timer = window.setTimeout(() => dismiss(id), s.remaining);
		}
	}
}

function push(kind: ToastKind, title: React.ReactNode, opts?: ToastOptions) {
	const id = ++seq;
	const evicted = items.slice(0, -4);
	for (const old of evicted) {
		const s = timers.get(old.id);
		if (s) {
			window.clearTimeout(s.timer);
			timers.delete(old.id);
		}
	}
	items = [
		...items.slice(-4),
		{ id, title, kind, description: opts?.description, action: opts?.action },
	];
	if (kind === "success") playSound("success");
	else if (kind === "error") playSound("error");
	emit();
	const duration = opts?.duration ?? 3200;
	if (typeof window !== "undefined") {
		timers.set(id, {
			remaining: duration,
			started: Date.now(),
			timer: isPaused() ? 0 : window.setTimeout(() => dismiss(id), duration),
		});
	}
	return id;
}

/** toast("Saved") · toast.success(…) · toast.error(…) · toast.dismiss(id) */
const toast = Object.assign(
	(title: React.ReactNode, opts?: ToastOptions) => push("default", title, opts),
	{
		success: (t: React.ReactNode, o?: ToastOptions) => push("success", t, o),
		error: (t: React.ReactNode, o?: ToastOptions) => push("error", t, o),
		dismiss,
	},
);

// Pressing a link or button inside a toast shouldn't also dismiss it.
const isInteractive = (target: EventTarget | null, card: HTMLElement) => {
	const el = (target as HTMLElement | null)?.closest?.(
		"a, button, input, select, textarea, [role='button']",
	);
	return !!el && el !== card && card.contains(el);
};

function ToastCard({
	item,
	y,
	scale,
	zIndex,
	onRef,
}: {
	item: ToastItem;
	y: number;
	scale: number;
	zIndex: number;
	onRef: (el: HTMLDivElement | null) => void;
}) {
	const [drag, setDrag] = React.useState<{ x: number; y: number } | null>(null);
	const gesture = React.useRef<{
		id: number;
		sx: number;
		sy: number;
		active: boolean;
	} | null>(null);

	const dx = drag?.x ?? 0;
	const dy = drag ? (drag.y >= 0 ? drag.y : -Math.log1p(-drag.y) * 5) : 0;

	return (
		<div
			ref={onRef}
			// Errors interrupt; everything else waits its turn.
			role={item.kind === "error" ? "alert" : "status"}
			aria-atomic
			// Focusable so keyboard users can reach it and press Escape.
			tabIndex={0}
			data-toast=""
			data-leaving={item.leaving ? "" : undefined}
			// Mouse presses shouldn't park focus on the card (focus pauses the timers).
			onMouseDown={(e) => {
				if (!isInteractive(e.target, e.currentTarget)) e.preventDefault();
			}}
			onPointerDown={(e) => {
				if (e.button !== 0 || isInteractive(e.target, e.currentTarget)) return;
				gesture.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, active: false };
			}}
			onPointerMove={(e) => {
				const g = gesture.current;
				if (!g || e.pointerId !== g.id) return;
				const mx = e.clientX - g.sx;
				const my = e.clientY - g.sy;
				if (!g.active) {
					if (Math.hypot(mx, my) < 6) return;
					g.active = true;
					e.currentTarget.setPointerCapture(e.pointerId);
				}
				setDrag({ x: mx, y: my });
			}}
			onPointerUp={(e) => {
				const g = gesture.current;
				gesture.current = null;
				if (!g) return;
				if (!g.active) {
					dismiss(item.id);
					return;
				}
				const mx = e.clientX - g.sx;
				const my = e.clientY - g.sy;
				setDrag(null);
				if (my > 32 || Math.abs(mx) > 80) dismiss(item.id);
			}}
			onPointerCancel={() => {
				gesture.current = null;
				setDrag(null);
			}}
			onKeyDown={(e) => {
				if (e.key !== "Escape") return;
				e.stopPropagation();
				// Hand focus to the next toast so a keyboard user can clear the stack in a row.
				const card = e.currentTarget;
				const rest = [
					...(card.parentElement?.querySelectorAll<HTMLElement>(
						"[data-toast]:not([data-leaving])",
					) ?? []),
				].filter((el) => el !== card);
				rest.at(-1)?.focus();
				dismiss(item.id);
			}}
			className={cn(
				"absolute right-0 bottom-0 left-0 flex touch-none select-none items-start gap-2.5 rounded-xl bg-raised px-3.5 py-3 shadow-float outline-offset-2",
				!drag && "transition-[translate,scale,opacity] duration-400 ease-spring",
				item.leaving ? "animate-pk-out" : "animate-[pk-toast-in_420ms_var(--pk-spring)]",
			)}
			style={{
				translate: `${dx}px ${y + dy}px`,
				scale,
				opacity: drag ? Math.max(0.2, 1 - Math.hypot(dx, Math.max(0, dy)) / 180) : 1,
				zIndex,
			}}
		>
			{item.kind === "success" && <CircleCheck className="mt-px size-4 shrink-0 text-success" />}
			{item.kind === "error" && <CircleAlert className="mt-px size-4 shrink-0 text-danger" />}
			<div className="min-w-0 flex-1">
				<p className="font-medium text-[14px] text-fg">{item.title}</p>
				{item.description && <p className="mt-0.5 text-[13px] text-fg-2">{item.description}</p>}
			</div>
			{item.action && (
				<button
					type="button"
					onClick={() => {
						item.action?.onClick();
						dismiss(item.id);
					}}
					className="-my-1 h-7 shrink-0 rounded-md bg-fill px-2.5 font-medium text-[13px] text-fg transition-[background-color,scale] duration-150 hover:bg-fill-hover active:scale-[0.97]"
				>
					{item.action.label}
				</button>
			)}
		</div>
	);
}

/**
 * Mount once. Toasts stack at the bottom; hover or focus to fan out and pause,
 * click, swipe, or press Escape to dismiss.
 */
function Toaster({
	className,
	label = "Notifications",
}: {
	className?: string;
	/** Accessible name of the notification region. */
	label?: string;
}) {
	const list = React.useSyncExternalStore(
		(cb) => {
			listeners.add(cb);
			return () => listeners.delete(cb);
		},
		() => items,
		() => EMPTY,
	);
	const [expanded, setExpanded] = React.useState(false);
	const [focused, setFocused] = React.useState(false);
	const refs = React.useRef(new Map<number, HTMLDivElement>());
	const sectionRef = React.useRef<HTMLElement>(null);
	const [heights, setHeights] = React.useState<Record<number, number>>({});
	const visible = list.slice(-3);

	// A focused toast that gets removed doesn't fire blur: un-pause by hand.
	// biome-ignore lint/correctness/useExhaustiveDependencies: re-check whenever the list changes
	React.useEffect(() => {
		if (focused && !sectionRef.current?.contains(document.activeElement)) {
			setFocused(false);
			setPaused("focus", false);
		}
	}, [list, focused]);

	// biome-ignore lint/correctness/useExhaustiveDependencies: re-measure whenever visible items change
	React.useLayoutEffect(() => {
		const next: Record<number, number> = {};
		let changed = false;
		for (const t of visible) {
			const h = refs.current.get(t.id)?.offsetHeight ?? 0;
			next[t.id] = h;
			if (heights[t.id] !== h) changed = true;
		}
		if (changed) setHeights(next);
	}, [list]);

	React.useEffect(
		() => () => {
			setPaused("hover", false);
			setPaused("focus", false);
		},
		[],
	);

	const open = expanded || focused;

	const offsets: number[] = [];
	let acc = 0;
	for (let k = visible.length - 1; k >= 0; k--) {
		offsets[k] = acc;
		acc += (heights[visible[k].id] || 48) + 8;
	}

	return (
		// Each toast is its own live region (status / alert), so the section isn't one too —
		// otherwise screen readers announce every toast twice.
		<section
			ref={sectionRef}
			aria-label={label}
			onPointerEnter={() => {
				setExpanded(true);
				setPaused("hover", true);
			}}
			onPointerLeave={() => {
				setExpanded(false);
				setPaused("hover", false);
			}}
			onFocus={() => {
				setFocused(true);
				setPaused("focus", true);
			}}
			onBlur={(e) => {
				if (e.currentTarget.contains(e.relatedTarget as Node)) return;
				setFocused(false);
				setPaused("focus", false);
			}}
			className={cn(
				"-translate-x-1/2 fixed bottom-6 left-1/2 z-[100] w-[min(360px,calc(100vw-32px))]",
				className,
			)}
		>
			{visible.map((t, i) => {
				const depth = visible.length - 1 - i;
				return (
					<ToastCard
						key={t.id}
						item={t}
						y={open ? -offsets[i] : -depth * 8}
						scale={open ? 1 : 1 - depth * 0.05}
						zIndex={i}
						onRef={(el) => {
							if (el) refs.current.set(t.id, el);
							else refs.current.delete(t.id);
						}}
					/>
				);
			})}
		</section>
	);
}

export { Toaster, toast };
