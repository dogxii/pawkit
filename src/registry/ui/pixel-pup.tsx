import * as React from "react";

/* 16×11 sprites. b body · w cream · e ear · k eye/nose · c closed eye · t tail */
const BASE = {
	sit: [
		"..........e..e..",
		"..........ee.ee.",
		".........bbbbbb.",
		".........bbbkbbb",
		".........bbbbbbk",
		"........wwwwbbb.",
		".......bbwwww...",
		"t.....bbbbbww...",
		"tt...bbbbbbww...",
		".tbbbbbbbbbwb...",
		"..wwwbbbb.ww.w..",
	],
	sitWag: [
		"..........e..e..",
		"..........ee.ee.",
		".........bbbbbb.",
		".........bbbkbbb",
		".........bbbbbbk",
		"t.......wwwwbbb.",
		"t......bbwwww...",
		".t....bbbbbww...",
		"..b..bbbbbbww...",
		"..bbbbbbbbbwb...",
		"..wwwbbbb.ww.w..",
	],
	stand: [
		"..........e..e..",
		"..........ee.ee.",
		".........bbbbbb.",
		".........bbbkbbb",
		"t........bbbbbbk",
		"tt.......wwwbbb.",
		".tbbbbbbbbwww...",
		"..bbbbbbbbbbb...",
		"..bbbbbbbbbbb...",
		"..wb.wb..wb.wb..",
		"..ww.ww..ww.ww..",
	],
	standWag: [
		"..........e..e..",
		"..........ee.ee.",
		"t........bbbbbb.",
		"t........bbbkbbb",
		".t.......bbbbbbk",
		"..b......wwwbbb.",
		"..bbbbbbbbwww...",
		"..bbbbbbbbbbb...",
		"..bbbbbbbbbbb...",
		"..wb.wb..wb.wb..",
		"..ww.ww..ww.ww..",
	],
	run: [
		"..........e..e..",
		"t.........ee.ee.",
		"tt.......bbbbbb.",
		".t.......bbbkbbb",
		"..b......bbbbbbk",
		"..bbbbbbbwwwbbb.",
		"..bbbbbbbbwww...",
		"..bbbbbbbbbbb...",
		".wb..bb..bb.wb..",
		"ww...ww..ww..ww.",
		"................",
	],
	sleep: [
		"................",
		"................",
		"................",
		"................",
		"................",
		".........ee.ee..",
		"t.......bbbbbb..",
		"tbbbbbbbbbccbbbk",
		".bbbbbbbbbbbbbb.",
		".wwbbbbbbbbwwww.",
		"................",
	],
};

type Pose = keyof typeof BASE;

const PALETTE: Record<string, string> = {
	b: "#e9a867",
	t: "#e9a867",
	w: "#fff4e6",
	e: "#c9783c",
	c: "#b8763f",
	k: "#2b2420",
};

function Sprite({ pose, blink, px }: { pose: Pose; blink: boolean; px: number }) {
	// One path per color: no seams between pixels when the pup is rotated or scaled.
	const paths: Record<string, string> = {};
	BASE[pose].forEach((row, y) => {
		[...row].forEach((ch, x) => {
			if (ch === ".") return;
			const c = PALETTE[blink && y === 3 && ch === "k" ? "c" : ch]; // the eye is the only "k" on row 3
			paths[c] = `${paths[c] ?? ""}M${x} ${y}h1v1h-1z`;
		});
	});
	return (
		<svg
			width={16 * px}
			height={11 * px}
			viewBox="0 0 16 11"
			shapeRendering="crispEdges"
			aria-hidden
			style={{ display: "block" }}
		>
			{Object.entries(paths).map(([fill, d]) => (
				<path key={fill} d={d} fill={fill} />
			))}
		</svg>
	);
}

const STORE = "pk-pup";
const NEAR = 160;
const SLEEP_AFTER = 20_000;

type Mood = "sit" | "alert" | "sleep";

interface PixelPupProps {
	/** Pixel scale. 3 → 48×33px. */
	size?: number;
	/** Chase the cursor instead of resting. Off by default — the pup is quiet. */
	follow?: boolean;
}

/**
 * A quiet pixel dog. It rests in a corner, blinks, looks toward your cursor,
 * stands up and wags when you come near, and dozes off when you leave.
 * Click to pet. Drag to carry it anywhere — it remembers the spot.
 */
function PixelPup({ size = 3, follow = false }: PixelPupProps) {
	const w = 16 * size;
	const h = 11 * size;
	const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
	const [mood, setMood] = React.useState<Mood>("sit");
	const [flip, setFlip] = React.useState(false);
	const [blink, setBlink] = React.useState(false);
	const [wag, setWag] = React.useState(false);
	const [running, setRunning] = React.useState(false);
	const [dragging, setDragging] = React.useState(false);
	const [fx, setFx] = React.useState<{ id: number; name: "hop" | "land" } | null>(null);
	const [bubble, setBubble] = React.useState<{ id: number; text: string } | null>(null);

	const posRef = React.useRef({ x: 0, y: 0 });
	const moodRef = React.useRef<Mood>("sit");
	moodRef.current = mood;
	const cursor = React.useRef<{ x: number; y: number } | null>(null);
	const sleepTimer = React.useRef<number | undefined>(undefined);
	const drag = React.useRef<{
		dx: number;
		dy: number;
		sx: number;
		sy: number;
		moved: boolean;
	} | null>(null);

	const clamp = React.useCallback(
		(p: { x: number; y: number }) => ({
			x: Math.min(window.innerWidth - w - 8, Math.max(8, p.x)),
			y: Math.min(window.innerHeight - h - 8, Math.max(8, p.y)),
		}),
		[w, h],
	);
	const place = React.useCallback((p: { x: number; y: number }) => {
		posRef.current = p;
		setPos(p);
	}, []);

	const scheduleSleep = React.useCallback(() => {
		window.clearTimeout(sleepTimer.current);
		sleepTimer.current = window.setTimeout(() => setMood("sleep"), SLEEP_AFTER);
	}, []);

	// Mount: restore spot, listen to the cursor (rAF-throttled, no polling).
	React.useEffect(() => {
		let saved: { x: number; y: number } | null = null;
		try {
			saved = JSON.parse(localStorage.getItem(STORE) ?? "null");
		} catch {}
		place(clamp(saved ?? { x: window.innerWidth - w - 28, y: window.innerHeight - h - 24 }));
		scheduleSleep();

		let raf = 0;
		const onMove = (e: PointerEvent) => {
			if (e.pointerType !== "mouse") return;
			cursor.current = { x: e.clientX, y: e.clientY };
			if (raf) return;
			raf = requestAnimationFrame(() => {
				raf = 0;
				const c = cursor.current;
				if (!c || drag.current) return;
				const p = posRef.current;
				const cx = p.x + w / 2;
				const near = Math.hypot(c.x - cx, c.y - (p.y + h / 2)) < NEAR;
				if (moodRef.current === "sleep") {
					if (!near) return; // far-away movement doesn't wake it
				} else scheduleSleep();
				if (near) {
					setMood("alert");
					scheduleSleep();
				} else if (moodRef.current === "alert") setMood("sit");
				if (Math.abs(c.x - cx) > 6) setFlip(c.x < cx);
			});
		};
		const onResize = () => place(clamp(posRef.current));
		window.addEventListener("pointermove", onMove, { passive: true });
		window.addEventListener("resize", onResize);
		return () => {
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("resize", onResize);
			window.clearTimeout(sleepTimer.current);
			cancelAnimationFrame(raf);
		};
	}, [clamp, place, scheduleSleep, w, h]);

	// Blink now and then while awake.
	React.useEffect(() => {
		if (mood === "sleep") return;
		let t: number;
		const loop = () => {
			t = window.setTimeout(
				() => {
					setBlink(true);
					t = window.setTimeout(() => {
						setBlink(false);
						loop();
					}, 140);
				},
				2500 + Math.random() * 3500,
			);
		};
		loop();
		return () => window.clearTimeout(t);
	}, [mood]);

	// Wag only when you're close.
	React.useEffect(() => {
		if (mood !== "alert" || dragging) return setWag(false);
		const id = window.setInterval(() => setWag((v) => !v), 170);
		return () => window.clearInterval(id);
	}, [mood, dragging]);

	// Optional: chase the cursor.
	React.useEffect(() => {
		if (!follow || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let frame = 0;
		const id = window.setInterval(() => {
			const c = cursor.current;
			if (!c || drag.current) return;
			const p = posRef.current;
			const dx = c.x - w / 2 - p.x;
			const dy = c.y + 18 - p.y;
			const d = Math.hypot(dx, dy);
			if (d > 28) {
				const k = Math.min(9, d) / d;
				place({ x: p.x + dx * k, y: p.y + dy * k });
				setFlip(dx < 0);
				setRunning(++frame % 2 === 1);
				setMood("alert");
				scheduleSleep();
			} else setRunning(false);
		}, 90);
		return () => {
			window.clearInterval(id);
			setRunning(false);
		};
	}, [follow, place, scheduleSleep, w]);

	// Paddle legs while carried.
	const [paddle, setPaddle] = React.useState(false);
	React.useEffect(() => {
		if (!dragging) return;
		const id = window.setInterval(() => setPaddle((v) => !v), 140);
		return () => window.clearInterval(id);
	}, [dragging]);

	const pet = () => {
		setMood("alert");
		scheduleSleep();
		setFx({ id: Date.now(), name: "hop" });
		setBubble({ id: Date.now(), text: "汪!" });
	};

	if (!pos) return null;

	const pose: Pose = dragging
		? paddle
			? "run"
			: "stand"
		: running
			? "run"
			: mood === "sleep"
				? "sleep"
				: mood === "alert"
					? wag
						? "standWag"
						: "stand"
					: "sit";

	return (
		<button
			type="button"
			aria-label="Pixel pup"
			onPointerDown={(e) => {
				if (e.button !== 0) return;
				e.currentTarget.setPointerCapture(e.pointerId);
				drag.current = {
					dx: e.clientX - pos.x,
					dy: e.clientY - pos.y,
					sx: e.clientX,
					sy: e.clientY,
					moved: false,
				};
			}}
			onPointerMove={(e) => {
				const d = drag.current;
				if (!d) return;
				if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return;
				if (!d.moved) {
					d.moved = true;
					setDragging(true);
					setMood("alert");
				}
				if (e.movementX) setFlip(e.movementX < 0);
				place(clamp({ x: e.clientX - d.dx, y: e.clientY - d.dy }));
			}}
			onPointerUp={() => {
				const d = drag.current;
				drag.current = null;
				if (!d) return;
				if (!d.moved) return pet();
				setDragging(false);
				setFx({ id: Date.now(), name: "land" });
				scheduleSleep();
				try {
					localStorage.setItem(STORE, JSON.stringify(posRef.current));
				} catch {}
			}}
			onPointerCancel={() => {
				drag.current = null;
				setDragging(false);
			}}
			onClick={(e) => {
				if (e.detail === 0) pet(); // keyboard
			}}
			className="fixed top-0 left-0 z-[90] touch-none select-none rounded-md outline-offset-4"
			style={{
				translate: `${pos.x}px ${pos.y}px`,
				cursor: dragging ? "grabbing" : "grab",
			}}
		>
			<span
				className="pointer-events-none absolute right-[14%] bottom-[-2px] left-[14%] h-1.5 rounded-[50%] bg-black/12 transition-[scale,opacity] duration-200 dark:bg-black/40"
				style={{ scale: dragging ? "0.65" : "1", opacity: dragging ? 0.5 : 1 }}
			/>
			<span
				className="block transition-[translate,rotate,scale] duration-300 ease-spring"
				style={{
					translate: dragging ? "0 -8px" : "0 0",
					rotate: dragging ? (flip ? "8deg" : "-8deg") : "0deg",
					scale: dragging ? "1.08" : "1",
				}}
			>
				<span
					key={fx?.id}
					className="block origin-bottom"
					style={{
						animation: fx
							? `${fx.name === "hop" ? "pk-hop 420ms" : "pk-land 360ms"} var(--pk-spring)`
							: undefined,
					}}
				>
					<span className="block" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
						<Sprite pose={pose} blink={blink} px={size} />
					</span>
				</span>
			</span>
			{mood === "sleep" && !dragging && (
				<span className="pointer-events-none absolute -top-3 right-0 animate-[pk-zz_2.4s_ease-in-out_infinite] font-mono font-semibold text-[11px] text-fg-3">
					z
				</span>
			)}
			{bubble && (
				<span
					key={bubble.id}
					className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 animate-[pk-bark_900ms_var(--pk-ease)_forwards] whitespace-nowrap rounded-full bg-raised px-1.5 py-0.5 font-semibold text-[11px] text-fg opacity-0 shadow-float"
				>
					{bubble.text}
				</span>
			)}
		</button>
	);
}

export { PixelPup };
