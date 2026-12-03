import { CircleAlert, CircleCheck } from "lucide-react";
import * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";

type ToastKind = "default" | "success" | "error";
interface ToastItem {
	id: number;
	title: React.ReactNode;
	description?: React.ReactNode;
	kind: ToastKind;
	leaving?: boolean;
}

const EMPTY: ToastItem[] = [];
let items: ToastItem[] = [];
let seq = 0;
let hovered = false;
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

function setPaused(pause: boolean) {
	hovered = pause;
	if (typeof window === "undefined") return;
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

function push(
	kind: ToastKind,
	title: React.ReactNode,
	opts?: { description?: React.ReactNode; duration?: number },
) {
	const id = ++seq;
	const evicted = items.slice(0, -4);
	for (const old of evicted) {
		const s = timers.get(old.id);
		if (s) {
			window.clearTimeout(s.timer);
			timers.delete(old.id);
		}
	}
	items = [...items.slice(-4), { id, title, kind, description: opts?.description }];
	if (kind === "success") playSound("success");
	else if (kind === "error") playSound("error");
	emit();
	const duration = opts?.duration ?? 3200;
	if (typeof window !== "undefined") {
		timers.set(id, {
			remaining: duration,
			started: Date.now(),
			timer: hovered ? 0 : window.setTimeout(() => dismiss(id), duration),
		});
	}
	return id;
}

/** toast("Saved") · toast.success(…) · toast.error(…) */
const toast = Object.assign(
	(title: React.ReactNode, opts?: { description?: React.ReactNode; duration?: number }) =>
		push("default", title, opts),
	{
		success: (t: React.ReactNode, o?: { description?: React.ReactNode; duration?: number }) =>
			push("success", t, o),
		error: (t: React.ReactNode, o?: { description?: React.ReactNode; duration?: number }) =>
			push("error", t, o),
		dismiss,
	},
);

function ToastCard({
	item,
	y,
	scale,
	opacity,
	zIndex,
	onRef,
}: {
	item: ToastItem;
	y: number;
	scale: number;
	opacity: number;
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
			role="status"
			onPointerDown={(e) => {
				if (e.button !== 0) return;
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
				if (!g?.active) {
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
			onKeyDown={(e) => e.key === "Escape" && dismiss(item.id)}
			className={cn(
				"absolute right-0 bottom-0 left-0 flex touch-none select-none items-start gap-2.5 rounded-xl bg-raised px-3.5 py-3 shadow-float",
				!drag && "transition-[translate,scale,opacity] duration-400 ease-spring",
				item.leaving ? "animate-pk-out" : "animate-[pk-toast-in_420ms_var(--pk-spring)]",
			)}
			style={{
				translate: `${dx}px ${y + dy}px`,
				scale,
				opacity: drag ? Math.max(0.2, 1 - Math.hypot(dx, Math.max(0, dy)) / 180) : opacity,
				zIndex,
			}}
		>
			{item.kind === "success" && <CircleCheck className="mt-px size-4 shrink-0 text-success" />}
			{item.kind === "error" && <CircleAlert className="mt-px size-4 shrink-0 text-danger" />}
			<div className="min-w-0 flex-1">
				<p className="font-medium text-[14px] text-fg">{item.title}</p>
				{item.description && <p className="mt-0.5 text-[13px] text-fg-2">{item.description}</p>}
			</div>
		</div>
	);
}

/** Mount once. Toasts stack at the bottom; hover to fan out, click or swipe to dismiss. */
function Toaster({ className }: { className?: string }) {
	const list = React.useSyncExternalStore(
		(cb) => {
			listeners.add(cb);
			return () => listeners.delete(cb);
		},
		() => items,
		() => EMPTY,
	);
	const [expanded, setExpanded] = React.useState(false);
	const refs = React.useRef(new Map<number, HTMLDivElement>());
	const [heights, setHeights] = React.useState<Record<number, number>>({});
	const visible = list.slice(-3);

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

	React.useEffect(() => () => setPaused(false), []);

	const offsets: number[] = [];
	let acc = 0;
	for (let k = visible.length - 1; k >= 0; k--) {
		offsets[k] = acc;
		acc += (heights[visible[k].id] || 48) + 8;
	}

	return (
		<section
			aria-live="polite"
			aria-label="Notifications"
			onPointerEnter={() => {
				setExpanded(true);
				setPaused(true);
			}}
			onPointerLeave={() => {
				setExpanded(false);
				setPaused(false);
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
						y={expanded ? -offsets[i] : -depth * 8}
						scale={expanded ? 1 : 1 - depth * 0.05}
						opacity={depth > 2 ? 0 : 1}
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
