/**
 * Tiny UI sounds, synthesized with WebAudio — no audio files.
 * Off by default: call setSoundEnabled(true) (e.g. from a settings switch).
 */
import * as React from "react";

export type SoundName = "tick" | "pop" | "toggleOn" | "toggleOff" | "success" | "error" | "whoosh";

const KEY = "pk-sound";
let enabled = typeof localStorage !== "undefined" && localStorage.getItem(KEY) === "1";
let ctx: AudioContext | null = null;
const listeners = new Set<() => void>();

export function setSoundEnabled(v: boolean) {
	enabled = v;
	try {
		localStorage.setItem(KEY, v ? "1" : "0");
	} catch {}
	for (const l of listeners) l();
	if (v) playSound("toggleOn");
}

export function useSoundEnabled() {
	return React.useSyncExternalStore(
		(cb) => {
			listeners.add(cb);
			return () => listeners.delete(cb);
		},
		() => enabled,
		() => false,
	);
}

function tone(
	ac: AudioContext,
	{
		freq,
		to,
		start = 0,
		dur = 0.06,
		type = "sine",
		gain = 0.12,
	}: {
		freq: number;
		to?: number;
		start?: number;
		dur?: number;
		type?: OscillatorType;
		gain?: number;
	},
) {
	const t = ac.currentTime + start;
	const o = ac.createOscillator();
	const g = ac.createGain();
	o.type = type;
	o.frequency.setValueAtTime(freq, t);
	if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
	g.gain.setValueAtTime(0, t);
	g.gain.linearRampToValueAtTime(gain, t + 0.004);
	g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
	o.connect(g).connect(ac.destination);
	o.start(t);
	o.stop(t + dur + 0.02);
}

function noise(ac: AudioContext, dur: number, gain: number) {
	const t = ac.currentTime;
	const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
	const data = buf.getChannelData(0);
	for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
	const src = ac.createBufferSource();
	const f = ac.createBiquadFilter();
	f.type = "bandpass";
	f.frequency.setValueAtTime(800, t);
	f.frequency.exponentialRampToValueAtTime(3000, t + dur);
	const g = ac.createGain();
	g.gain.value = gain;
	src.buffer = buf;
	src.connect(f).connect(g).connect(ac.destination);
	src.start(t);
}

const recipes: Record<SoundName, (ac: AudioContext) => void> = {
	tick: (ac) => tone(ac, { freq: 1800, dur: 0.018, type: "square", gain: 0.03 }),
	pop: (ac) => tone(ac, { freq: 420, to: 880, dur: 0.07, gain: 0.14 }),
	toggleOn: (ac) => {
		tone(ac, { freq: 660, dur: 0.05, gain: 0.08 });
		tone(ac, { freq: 990, start: 0.045, dur: 0.06, gain: 0.08 });
	},
	toggleOff: (ac) => {
		tone(ac, { freq: 990, dur: 0.05, gain: 0.07 });
		tone(ac, { freq: 660, start: 0.045, dur: 0.06, gain: 0.07 });
	},
	success: (ac) => {
		for (const [i, f] of [523.25, 659.25, 783.99].entries())
			tone(ac, { freq: f, start: i * 0.06, dur: 0.12, type: "triangle", gain: 0.09 });
	},
	error: (ac) => {
		tone(ac, { freq: 311, dur: 0.09, type: "triangle", gain: 0.1 });
		tone(ac, { freq: 233, start: 0.08, dur: 0.14, type: "triangle", gain: 0.1 });
	},
	whoosh: (ac) => noise(ac, 0.16, 0.05),
};

/**
 * Plays only when sounds are enabled (they're opt-in, off by default).
 * Not tied to prefers-reduced-motion: that setting is about movement, not audio.
 */
export function playSound(name: SoundName) {
	if (!enabled || typeof window === "undefined") return;
	try {
		ctx ??= new AudioContext();
		if (ctx.state === "suspended") ctx.resume();
		recipes[name](ctx);
	} catch {}
}
