import * as React from "react";
import { cn } from "@/registry/lib/utils";
import { Input } from "@/registry/ui/input";
import {
	PUP_PALETTES,
	type PupPalette,
	type PupPaletteName,
	PupSprite,
} from "@/registry/ui/pixel-pup";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { Tuner, TunerColor, TunerSection, TunerToggle } from "@/registry/ui/tuner";
import { PupContext } from "../components/pup";
import { tx } from "../i18n";

export default function PixelPupDemo() {
	const NAMES: Record<PupPaletteName, string> = {
		shiba: tx("柴犬", "Shiba"),
		cream: tx("奶油", "Cream"),
		cocoa: tx("可可", "Cocoa"),
		husky: tx("哈士奇", "Husky"),
		midnight: tx("午夜", "Midnight"),
		ginger: tx("橘子", "Ginger"),
	};
	const [pup, patch, reset] = React.useContext(PupContext);
	const colors: PupPalette =
		typeof pup.palette === "string" ? PUP_PALETTES[pup.palette] : pup.palette;
	const setColor = (k: keyof PupPalette) => (v: string) =>
		patch({ palette: { ...colors, [k]: v } });

	return (
		<div className="flex flex-wrap items-center justify-center gap-10">
			<div className="flex flex-col items-center gap-6">
				<div className="flex items-end gap-5">
					<PupSprite species={pup.species} palette={pup.palette} pose="sit" size={6} />
					<PupSprite species={pup.species} palette={pup.palette} pose="stand" size={6} />
					<PupSprite species={pup.species} palette={pup.palette} pose="sleep" size={6} />
				</div>
				<p className="max-w-64 text-center text-[13px] text-fg-3 leading-relaxed">
					{tx(
						"在这里调整，右下角那只也会跟着变。靠近看看、摸摸它，或者拖去别处。",
						"Tweak it here and the one in the corner follows. Come close, pet it, or drag it around.",
					)}
				</p>
			</div>

			<Tuner title={tx("定制", "Customize")} onReset={reset}>
				<SegmentedControl
					aria-label={tx("物种", "Species")}
					size="sm"
					className="w-full [&>button]:flex-1"
					value={pup.species}
					onValueChange={(species) =>
						patch({ species, palette: species === "cat" ? "ginger" : "shiba" })
					}
					options={[
						{ value: "dog", label: tx("小狗", "Dog") },
						{ value: "cat", label: tx("小猫", "Cat") },
					]}
				/>
				<div className="grid grid-cols-6 gap-1.5">
					{(Object.keys(PUP_PALETTES) as PupPaletteName[]).map((name) => {
						const c = PUP_PALETTES[name];
						const active = pup.palette === name;
						return (
							<button
								key={name}
								type="button"
								aria-label={NAMES[name]}
								title={NAMES[name]}
								onClick={() => patch({ palette: name })}
								className={cn(
									"grid aspect-square place-items-center rounded-[10px] bg-fill transition-[box-shadow,scale] duration-200 ease-spring active:scale-90",
									active && "shadow-[0_0_0_2px_var(--pk-accent)]",
								)}
							>
								<span
									className="size-4 rounded-full"
									style={{ background: `linear-gradient(135deg, ${c.body} 55%, ${c.belly} 55%)` }}
								/>
							</button>
						);
					})}
				</div>
				<TunerSection title={tx("颜色", "Colors")}>
					<TunerColor label={tx("身体", "Body")} value={colors.body} onChange={setColor("body")} />
					<TunerColor
						label={tx("肚子", "Belly")}
						value={colors.belly}
						onChange={setColor("belly")}
					/>
					<TunerColor label={tx("耳朵", "Ears")} value={colors.ear} onChange={setColor("ear")} />
					<TunerColor label={tx("眼睛", "Eyes")} value={colors.eye} onChange={setColor("eye")} />
				</TunerSection>
				<TunerSection title={tx("行为", "Behavior")}>
					<div className="col-span-2 flex h-[52px] flex-col justify-between rounded-[10px] bg-fill px-2.5 py-2">
						<label htmlFor="pk-bark" className="text-fg-3">
							{tx("叫声", "Bark")}
						</label>
						<Input
							id="pk-bark"
							value={pup.bark}
							maxLength={8}
							placeholder={pup.species === "cat" ? tx("喵~", "Meow~") : tx("汪!", "Woof!")}
							onChange={(e) => patch({ bark: e.target.value })}
							className="h-auto rounded-none bg-transparent p-0 font-medium text-[13px] hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
						/>
					</div>
					<TunerToggle
						label={tx("跟着鼠标", "Follow cursor")}
						value={pup.follow}
						onChange={(follow) => patch({ follow })}
						wide
					/>
				</TunerSection>
			</Tuner>
		</div>
	);
}

// Usage:
// <PixelPup />
// <PixelPup species="cat" palette="midnight" bark={tx("喵", "Meow")} />
// <PixelPup palette={{ body: "#8c95a1", belly: "#fff", ear: "#5e6670", eye: "#111" }} follow />
