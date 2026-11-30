import { ArrowRight } from "lucide-react";
import * as React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/registry/lib/utils";
import { Button } from "@/registry/ui/button";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { Slider } from "@/registry/ui/slider";
import { Stepper } from "@/registry/ui/stepper";
import { Switch } from "@/registry/ui/switch";
import { Tuner, TunerColor, TunerNumber, TunerSection, TunerToggle } from "@/registry/ui/tuner";
import { InstallCommand } from "../components/code";
import { PawMark } from "../components/logo";
import { setDark, useDark } from "../components/theme";
import DropzoneDemo from "../demos/dropzone";
import FluidHoverDemo from "../demos/fluid-hover";
import ListDemo from "../demos/list";
import ToastDemo from "../demos/toast";
import TooltipDemo from "../demos/tooltip";

function Cell({
	to,
	label,
	className = "",
	children,
}: {
	to: string;
	label: string;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<div
			className={cn(
				"group relative flex min-h-[220px] flex-col items-center justify-center rounded-[28px] bg-stage p-6 pb-12 sm:min-h-[280px]",
				className,
			)}
		>
			{children}
			<Link
				to={`/docs/${to}`}
				className="absolute bottom-4 left-5 flex items-center gap-1 text-[12px] text-fg-3 transition-colors hover:text-fg"
			>
				{label}
				<ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all duration-300 ease-spring group-hover:translate-x-0 group-hover:opacity-100" />
			</Link>
		</div>
	);
}

const DEFAULTS = { accent: "#0a7cff", radius: 12 };

function ThemeTuner() {
	const dark = useDark();
	const [t, setT] = React.useState(DEFAULTS);
	React.useEffect(() => {
		const s = document.documentElement.style;
		if (t.accent === DEFAULTS.accent) s.removeProperty("--pk-accent");
		else s.setProperty("--pk-accent", t.accent);
		s.setProperty("--pk-radius", `${t.radius}px`);
	}, [t]);
	React.useEffect(
		() => () => {
			document.documentElement.style.removeProperty("--pk-accent");
			document.documentElement.style.removeProperty("--pk-radius");
		},
		[],
	);
	return (
		<Tuner title="主题" onReset={() => setT(DEFAULTS)}>
			<TunerSection>
				<TunerColor
					label="强调色"
					value={t.accent}
					onChange={(accent) => setT((v) => ({ ...v, accent }))}
				/>
				<TunerNumber
					label="圆角"
					value={t.radius}
					min={0}
					max={20}
					unit="px"
					onChange={(radius) => setT((v) => ({ ...v, radius }))}
				/>
				<TunerToggle label="深色" value={dark} onChange={setDark} wide />
			</TunerSection>
		</Tuner>
	);
}

function Controls() {
	const [range, setRange] = React.useState("Week");
	const [gap, setGap] = React.useState(24);
	return (
		<div className="flex w-full max-w-72 flex-col items-center gap-5">
			<SegmentedControl value={range} onValueChange={setRange} options={["Day", "Week", "Month"]} />
			<Stepper label="Gap" value={gap} onValueChange={setGap} min={0} max={96} step={4} />
			<div className="flex w-full items-center gap-4 rounded-2xl bg-surface p-3.5 shadow-card">
				<Slider defaultValue={[64]} aria-label="Volume" />
				<Switch defaultChecked aria-label="On" />
			</div>
		</div>
	);
}

export function Home() {
	return (
		<main className="mx-auto max-w-[1160px] px-5 pb-24">
			<section className="flex flex-col items-center pt-14 pb-12 text-center sm:pt-20 sm:pb-16">
				<PawMark className="mb-5 size-11 text-fg" />
				<h1 className="font-semibold text-[44px] leading-none tracking-tight sm:text-[56px]">
					PawKit
				</h1>
				<p className="mt-4 text-balance text-[16px] text-fg-2 sm:text-[17px]">
					安静、柔软、有手感的 React 组件。
					<wbr />
					代码归你。
				</p>
				<div className="mt-8 flex w-full max-w-[520px] flex-col items-stretch gap-2.5 sm:flex-row">
					<Button variant="solid" size="lg" asChild>
						<Link to="/docs">开始使用</Link>
					</Button>
					<InstallCommand name="button" className="h-11 flex-1" />
				</div>
			</section>

			<section className="grid grid-cols-1 gap-3 md:grid-cols-6 lg:grid-cols-12">
				<Cell to="list" label="List" className="md:col-span-3 lg:col-span-4 lg:row-span-2">
					<ListDemo />
				</Cell>
				<Cell
					to="segmented-control"
					label="Segmented · Stepper · Slider"
					className="md:col-span-3 lg:col-span-4"
				>
					<Controls />
				</Cell>
				<Cell to="dropzone" label="Dropzone" className="md:col-span-3 lg:col-span-4">
					<DropzoneDemo />
				</Cell>
				<Cell to="tuner" label="Tuner" className="md:col-span-3 lg:col-span-4">
					<ThemeTuner />
				</Cell>
				<Cell to="fluid-hover" label="Fluid Hover" className="md:col-span-3 lg:col-span-4">
					<FluidHoverDemo />
				</Cell>
				<Cell to="tooltip" label="Tooltip" className="md:col-span-3 lg:col-span-6 sm:min-h-[200px]">
					<TooltipDemo />
				</Cell>
				<Cell
					to="toast"
					label="Toast · Button"
					className="md:col-span-3 lg:col-span-6 sm:min-h-[200px]"
				>
					<ToastDemo />
				</Cell>
			</section>

			<footer className="pt-16 text-center text-[13px] text-fg-3">
				由{" "}
				<a href="https://dogxi.me" className="text-fg-2 hover:text-fg">
					Dogxi
				</a>{" "}
				在想成为 UI 设计大佬的第 1147 天做成。
			</footer>
		</main>
	);
}
