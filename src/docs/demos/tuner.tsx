import * as React from "react";
import { Tuner, TunerColor, TunerNumber, TunerSection, TunerToggle } from "@/registry/ui/tuner";
import { tx } from "../i18n";

const initial = { width: 320, padding: 24, radius: 16, gap: 12, color: "#3b82f6", shadow: true };

export default function TunerDemo() {
	const [s, set] = React.useState(initial);
	const patch = (p: Partial<typeof initial>) => set((v) => ({ ...v, ...p }));
	return (
		<div className="flex flex-wrap items-center justify-center gap-8">
			<div
				className="flex flex-col bg-surface transition-shadow"
				style={{
					width: s.width * 0.6,
					padding: s.padding * 0.6,
					borderRadius: s.radius,
					gap: s.gap * 0.6,
					boxShadow: s.shadow ? "var(--pk-shadow-float)" : "none",
				}}
			>
				<div
					className="h-16 rounded-lg"
					style={{ background: s.color, borderRadius: Math.max(0, s.radius - s.padding * 0.6) }}
				/>
				<div className="h-2 w-2/3 rounded-full bg-fill" />
				<div className="h-2 w-1/3 rounded-full bg-fill" />
			</div>
			<Tuner onReset={() => set(initial)}>
				<TunerSection title={tx("布局", "Layout")}>
					<TunerNumber
						label={tx("宽度", "Width")}
						value={s.width}
						onChange={(width) => patch({ width })}
						min={200}
						max={480}
						unit="px"
					/>
					<TunerNumber
						label={tx("内边距", "Padding")}
						value={s.padding}
						onChange={(padding) => patch({ padding })}
						min={0}
						max={48}
						unit="px"
					/>
					<TunerNumber
						label={tx("圆角", "Radius")}
						value={s.radius}
						onChange={(radius) => patch({ radius })}
						min={0}
						max={40}
						unit="px"
					/>
					<TunerNumber
						label={tx("间距", "Gap")}
						value={s.gap}
						onChange={(gap) => patch({ gap })}
						min={0}
						max={40}
						unit="px"
					/>
				</TunerSection>
				<TunerSection title={tx("外观", "Appearance")}>
					<TunerColor
						label={tx("背景色", "Background")}
						value={s.color}
						onChange={(color) => patch({ color })}
					/>
					<TunerToggle
						label={tx("阴影", "Shadow")}
						value={s.shadow}
						onChange={(shadow) => patch({ shadow })}
					/>
				</TunerSection>
			</Tuner>
		</div>
	);
}
