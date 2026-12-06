import * as React from "react";
import { playSound } from "@/registry/lib/sounds";
import { cn } from "@/registry/lib/utils";

/* 16×11 sprites, facing right. b body · t tail · w belly · e ear · k eye · n nose · c closed eye */
const DOG = {
	sit: [
		"..........e..e..",
		"..........ee.ee.",
		".........bbbbbb.",
		".........bbbkbbb",
		".........bbbbbbn",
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
		".........bbbbbbn",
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
		"t........bbbbbbn",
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
		".t.......bbbbbbn",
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
		"..b......bbbbbbn",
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
		"tbbbbbbbbbccbbbn",
		".bbbbbbbbbbbbbb.",
		".wwbbbbbbbbwwww.",
		"................",
	],
};

const CAT: typeof DOG = {
	sit: [
		"...........e..e.",
		"..........ee.ee.",
		"..........bbbbb.",
		"..........bbkbbb",
		"..........bbbbbn",
		"...........wbbb.",
		"t.........bwww..",
		"t........bbwww..",
		"t.......bbbbww..",
		".t......bbbbww..",
		".tbbbbbbbbbwbw..",
	],
	sitWag: [
		"...........e..e.",
		"..........ee.ee.",
		"..........bbbbb.",
		"..........bbkbbb",
		"..........bbbbbn",
		"t..........wbbb.",
		".t........bwww..",
		".t.......bbwww..",
		"..t.....bbbbww..",
		"..t.....bbbbww..",
		"...bbbbbbbbwbw..",
	],
	stand: [
		"...........e..e.",
		"t.........ee.ee.",
		"t.........bbbbb.",
		".t........bbkbbb",
		".t........bbbbbn",
		"..t......bbwbb..",
		"..bbbbbbbbbww...",
		"..bbbbbbbbbbw...",
		"..bbbbbbbbbbb...",
		"..b.b....b.b....",
		"..w.w....w.w....",
	],
	standWag: [
		"...........e..e.",
		"..........ee.ee.",
		"t.........bbbbb.",
		"t.........bbkbbb",
		".t........bbbbbn",
		"..t......bbwbb..",
		"..bbbbbbbbbww...",
		"..bbbbbbbbbbw...",
		"..bbbbbbbbbbb...",
		"..b.b....b.b....",
		"..w.w....w.w....",
	],
	run: [
		"...........e..e.",
		"..........ee.ee.",
		"tt........bbbbb.",
		"..t.......bbkbbb",
		"...t......bbbbbn",
		"...bbbbbbbbwbb..",
		"..bbbbbbbbbbw...",
		"..bbbbbbbbbbb...",
		".bb.........bb..",
		"bw...........wb.",
		"................",
	],
	sleep: [
		"................",
		"................",
		"................",
		"................",
		"................",
		"...........e.e..",
		"......bbbbbbbbb.",
		".....bbbbbbbccbn",
		"....bbbbbbbbbbb.",
		".ttbbbbbbbbbbww.",
		".twwbbbbbbbbbw..",
	],
};

type Pose = keyof typeof DOG;
export type PupPose = Pose;
export type PupSpecies = "dog" | "cat";

export interface PupPalette {
	body: string;
	belly: string;
	ear: string;
	eye: string;
	nose?: string;
}

/** Built-in coats. Pass a name, or your own PupPalette. */
export const PUP_PALETTES = {
	shiba: { body: "#e9a867", belly: "#fff4e6", ear: "#c9783c", eye: "#2b2420" },
	cream: { body: "#f1d7ae", belly: "#fffaf0", ear: "#dcb27c", eye: "#3a2e26" },
	cocoa: { body: "#8b5e3c", belly: "#f1d9bd", ear: "#6b4429", eye: "#1d1410" },
	husky: { body: "#8c95a1", belly: "#f4f6f8", ear: "#5e6670", eye: "#1f2937", nose: "#1f2937" },
	midnight: { body: "#3d3a40", belly: "#e9e4dc", ear: "#29262b", eye: "#f5c542", nose: "#f19ab0" },
	ginger: { body: "#f39c4a", belly: "#fff1df", ear: "#d9762a", eye: "#3b2a1a", nose: "#f19ab0" },
} satisfies Record<string, PupPalette>;
export type PupPaletteName = keyof typeof PUP_PALETTES;

function resolve(p: PupPalette): Record<string, string> {
	return { b: p.body, t: p.body, w: p.belly, e: p.ear, k: p.eye, n: p.nose ?? p.eye, c: p.ear };
}

function Sprite({
	sprites,
	pose,
	blink,
	px,
	colors,
}: {
	sprites: typeof DOG;
	pose: Pose;
	blink: boolean;
	px: number;
	colors: Record<string, string>;
}) {
	// One path per color: no seams between pixels when the pup is rotated or scaled.
	const paths: Record<string, string> = {};
	sprites[pose].forEach((row, y) => {
		[...row].forEach((ch, x) => {
			if (ch === ".") return;
			const fill = colors[blink && ch === "k" ? "c" : ch];
			paths[fill] = `${paths[fill] ?? ""}M${x} ${y}h1v1h-1z`;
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

/** A static sprite, e.g. for previews or avatars. */
function PupSprite({
	species = "dog",
	palette = species === "cat" ? "ginger" : "shiba",
	pose = "sit",
	size = 4,
}: {
	species?: PupSpecies;
	palette?: PupPaletteName | PupPalette;
	pose?: Pose;
	size?: number;
}) {
	const colors = resolve(typeof palette === "string" ? PUP_PALETTES[palette] : palette);
	return (
		<Sprite
			sprites={species === "cat" ? CAT : DOG}
			pose={pose}
			blink={false}
			px={size}
			colors={colors}
		/>
	);
}

const STORE = "pk-pup";
const NEAR = 160;

const REDUCE = "(prefers-reduced-motion: reduce)";
/** Live `prefers-reduced-motion`: the pup's frame-by-frame acting is JS, so CSS alone can't calm it. */
function useReducedMotion() {
	return React.useSyncExternalStore(
		(cb) => {
			if (typeof matchMedia !== "function") return () => {};
			const mq = matchMedia(REDUCE);
			mq.addEventListener("change", cb);
			return () => mq.removeEventListener("change", cb);
		},
		() => (typeof matchMedia === "function" ? matchMedia(REDUCE).matches : false),
		() => false,
	);
}

/** 汪! / 喵~ on Chinese pages, Woof! / Meow~ elsewhere. */
function defaultBark(species: PupSpecies) {
	const lang =
		(typeof document !== "undefined" && document.documentElement.lang) ||
		(typeof navigator !== "undefined" && navigator.language) ||
		"";
	const zh = lang.toLowerCase().startsWith("zh");
	if (species === "cat") return zh ? "喵~" : "Meow~";
	return zh ? "汪!" : "Woof!";
}

type Mood = "sit" | "alert" | "sleep";

interface PixelPupProps {
	/** Pixel scale. 3 → 48×33px. */
	size?: number;
	/** Chase the cursor instead of resting. Off by default — the pup is quiet. */
	follow?: boolean;
	species?: PupSpecies;
	/** A preset name or your own colors. */
	palette?: PupPaletteName | PupPalette;
	/** What it says when petted. Defaults to 汪! / 喵~ on Chinese pages, Woof! / Meow~ elsewhere. */
	bark?: string;
	/** Milliseconds of quiet before it dozes off. */
	sleepAfter?: number;
	/** localStorage key for remembering dragged spot, or false to disable. */
	storageKey?: string | false;
}

/**
 * A quiet pixel dog. It rests in a corner, blinks, looks toward your cursor,
 * stands up and wags when you come near, and dozes off when you leave.
 * Click to pet. Drag to carry it anywhere — it remembers the spot.
 */
function PixelPup({
	size = 3,
	follow = false,
	species = "dog",
	palette = species === "cat" ? "ginger" : "shiba",
	bark,
	sleepAfter = 20_000,
	storageKey = STORE,
}: PixelPupProps) {
	const sprites = species === "cat" ? CAT : DOG;
	// Reduced motion: it still reacts (pose changes), but no blinking, wagging, or paddling loops.
	const still = useReducedMotion();
	const colors = React.useMemo(
		() => resolve(typeof palette === "string" ? PUP_PALETTES[palette] : palette),
		[palette],
	);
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
		sleepTimer.current = window.setTimeout(() => setMood("sleep"), sleepAfter);
	}, [sleepAfter]);

	// Mount: restore spot, listen to the cursor (rAF-throttled, no polling).
	React.useEffect(() => {
		let saved: { x: number; y: number } | null = null;
		if (storageKey) {
			try {
				saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
			} catch {}
		}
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
	}, [clamp, place, scheduleSleep, storageKey, w, h]);

	// Blink now and then while awake.
	React.useEffect(() => {
		if (mood === "sleep" || still) return;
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
	}, [mood, still]);

	// Wag while you're close, plus two settling wags as it sits back down.
	const wasAlert = React.useRef(false);
	React.useEffect(() => {
		if (dragging || still) {
			setWag(false);
			return;
		}
		if (mood === "alert") {
			wasAlert.current = true;
			const id = window.setInterval(() => setWag((v) => !v), 170);
			return () => window.clearInterval(id);
		}
		if (mood === "sit" && wasAlert.current) {
			wasAlert.current = false;
			let ticks = 0;
			const id = window.setInterval(() => {
				ticks++;
				setWag(ticks % 2 === 1);
				if (ticks >= 4) window.clearInterval(id);
			}, 200);
			return () => {
				window.clearInterval(id);
				setWag(false);
			};
		}
		setWag(false);
	}, [mood, dragging, still]);

	// Optional: chase the cursor.
	React.useEffect(() => {
		if (!follow || still) return;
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
	}, [follow, still, place, scheduleSleep, w]);

	// Paddle legs while carried.
	const [paddle, setPaddle] = React.useState(false);
	React.useEffect(() => {
		if (!dragging || still) return;
		const id = window.setInterval(() => setPaddle((v) => !v), 140);
		return () => window.clearInterval(id);
	}, [dragging, still]);

	// The bark bubble leaves after its animation (or right away to the eye, with reduced motion).
	React.useEffect(() => {
		if (!bubble) return;
		const id = window.setTimeout(() => setBubble(null), 900);
		return () => window.clearTimeout(id);
	}, [bubble]);

	const pet = () => {
		playSound("pop");
		setMood("alert");
		scheduleSleep();
		if (!still) setFx({ id: Date.now(), name: "hop" });
		setBubble({ id: Date.now(), text: bark ?? defaultBark(species) });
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
					: wag
						? "sitWag"
						: "sit";

	return (
		<button
			type="button"
			aria-label={species === "cat" ? "Pixel cat" : "Pixel pup"}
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
				if (!still) setFx({ id: Date.now(), name: "land" });
				scheduleSleep();
				if (storageKey) {
					try {
						localStorage.setItem(storageKey, JSON.stringify(posRef.current));
					} catch {}
				}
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
						animation:
							fx && !still
								? `${fx.name === "hop" ? "pk-hop 420ms" : "pk-land 360ms"} var(--pk-spring)`
								: undefined,
					}}
				>
					<span className="block" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
						<Sprite sprites={sprites} pose={pose} blink={blink} px={size} colors={colors} />
					</span>
				</span>
			</span>
			{mood === "sleep" && !dragging && (
				<span
					className={cn(
						"pointer-events-none absolute -top-3 right-0 font-mono font-semibold text-[11px] text-fg-3",
						still ? "opacity-70" : "animate-[pk-zz_2.4s_ease-in-out_infinite]",
					)}
				>
					z
				</span>
			)}
			{bubble && (
				<span
					key={bubble.id}
					className={cn(
						"pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-raised px-1.5 py-0.5 font-semibold text-[11px] text-fg shadow-float",
						still ? "opacity-100" : "animate-[pk-bark_900ms_var(--pk-ease)_forwards] opacity-0",
					)}
				>
					{bubble.text}
				</span>
			)}
		</button>
	);
}

export { PixelPup, PupSprite };
