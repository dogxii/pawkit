import { playSound, type SoundName, setSoundEnabled, useSoundEnabled } from "@/registry/lib/sounds";
import { Button } from "@/registry/ui/button";
import { Switch } from "@/registry/ui/switch";
import { tx } from "../i18n";

const sounds: { name: SoundName; label: string }[] = [
	{ name: "tick", label: "tick" },
	{ name: "pop", label: "pop" },
	{ name: "toggleOn", label: "toggle on" },
	{ name: "toggleOff", label: "toggle off" },
	{ name: "success", label: "success" },
	{ name: "error", label: "error" },
	{ name: "whoosh", label: "whoosh" },
];

export default function SoundsDemo() {
	const on = useSoundEnabled();
	return (
		<div className="flex w-80 flex-col items-center gap-5">
			<div className="flex items-center gap-3 rounded-xl bg-surface py-2.5 pr-3 pl-4 text-[14px] shadow-card">
				<label htmlFor="pk-sound-switch">{tx("开启音效", "Sound effects")}</label>
				<Switch id="pk-sound-switch" checked={on} onCheckedChange={setSoundEnabled} />
			</div>
			<div className="flex flex-wrap justify-center gap-1.5">
				{sounds.map((s) => (
					<Button key={s.name} size="sm" disabled={!on} onClick={() => playSound(s.name)}>
						{s.label}
					</Button>
				))}
			</div>
		</div>
	);
}
