import { ArrowRight, Check, Plus, Search, Sparkles } from "lucide-react";
import * as React from "react";
import { Link } from "react-router-dom";
import { cn } from "@/registry/lib/utils";
import { Avatar, AvatarGroup } from "@/registry/ui/avatar";
import { Button } from "@/registry/ui/button";
import { Card } from "@/registry/ui/card";
import { EmptyState } from "@/registry/ui/empty-state";
import { Kbd } from "@/registry/ui/kbd";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { Slider } from "@/registry/ui/slider";
import { Stepper } from "@/registry/ui/stepper";
import { Switch } from "@/registry/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/registry/ui/tabs";
import { toast } from "@/registry/ui/toast";
import { Tuner, TunerColor, TunerNumber, TunerSection, TunerToggle } from "@/registry/ui/tuner";
import { adaptPm, copyUrlText, InstallCommand, useCopy, usePm } from "../components/code";
import { PawMark } from "../components/logo";
import { PaletteContext } from "../components/palette";
import { setDark, useDark } from "../components/theme";
import DialogDemo from "../demos/dialog";
import DropzoneDemo from "../demos/dropzone";
import FluidHoverDemo from "../demos/fluid-hover";
import JuicyButtonDemo from "../demos/juicy-button";
import ListDemo from "../demos/list";
import MenuDemo from "../demos/menu";
import PopoverDemo from "../demos/popover";
import TooltipDemo from "../demos/tooltip";
import { tx } from "../i18n";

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
		<Tuner title={tx("主题", "Theme")} onReset={() => setT(DEFAULTS)}>
			<TunerSection>
				<TunerColor
					label={tx("强调色", "Accent")}
					value={t.accent}
					onChange={(accent) => setT((v) => ({ ...v, accent }))}
				/>
				<TunerNumber
					label={tx("圆角", "Radius")}
					value={t.radius}
					min={0}
					max={20}
					unit="px"
					onChange={(radius) => setT((v) => ({ ...v, radius }))}
				/>
				<TunerToggle label={tx("深色", "Dark")} value={dark} onChange={setDark} wide />
			</TunerSection>
		</Tuner>
	);
}

function Controls() {
	const [range, setRange] = React.useState(tx("周", "Week"));
	const [gap, setGap] = React.useState(24);
	return (
		<div className="flex w-full max-w-72 flex-col items-center gap-5">
			<SegmentedControl
				value={range}
				onValueChange={setRange}
				options={[tx("日", "Day"), tx("周", "Week"), tx("月", "Month")]}
			/>
			<Stepper
				label={tx("间距", "Gap")}
				value={gap}
				onValueChange={setGap}
				min={0}
				max={96}
				step={4}
			/>
			<div className="flex w-full items-center gap-4 rounded-2xl bg-surface p-3.5 shadow-card">
				<Slider defaultValue={[64]} aria-label={tx("音量", "Volume")} />
				<Switch defaultChecked aria-label="On" />
			</div>
		</div>
	);
}

function TabsAvatar() {
	return (
		<div className="flex flex-col items-center gap-8">
			<Tabs defaultValue="all">
				<TabsList variant="pill">
					<TabsTrigger value="all">{tx("全部", "All")}</TabsTrigger>
					<TabsTrigger value="unread">{tx("未读", "Unread")}</TabsTrigger>
					<TabsTrigger value="starred">{tx("星标", "Starred")}</TabsTrigger>
				</TabsList>
			</Tabs>
			<AvatarGroup max={4} size={36}>
				<Avatar name="Dogxi" src="https://github.com/dogxii.png" />
				<Avatar name="狗管家" />
				<Avatar name="Jerry" />
				<Avatar name="Viki" />
				<Avatar name="Mochi" />
				<Avatar name="Bun" />
			</AvatarGroup>
		</div>
	);
}

function Overlays() {
	const openPalette = React.useContext(PaletteContext);
	return (
		<div className="flex flex-col items-center gap-3">
			<div className="flex flex-wrap items-center justify-center gap-2">
				<MenuDemo />
				<PopoverDemo />
				<DialogDemo />
			</div>
			<div className="flex flex-wrap items-center justify-center gap-2">
				<Button variant="surface" onClick={() => openPalette(true)}>
					<Search /> {tx("搜索", "Search")} <Kbd className="ml-0.5">⌘K</Kbd>
				</Button>
				<Button
					variant="surface"
					onClick={() =>
						toast.success(tx("已保存", "Saved"), {
							description: tx("更改已同步至云端", "Changes synced to the cloud"),
						})
					}
				>
					{tx("通知", "Toast")}
				</Button>
			</div>
		</div>
	);
}

function AgentBar() {
	const pm = usePm();
	const skillCmd = adaptPm("npx skills add dogxii/pawkit", pm);
	const { copied: skillCopied, copy: copySkill } = useCopy();
	const [aiCopied, setAiCopied] = React.useState(false);

	const copyForAI = async () => {
		await copyUrlText("/llms.txt");
		setAiCopied(true);
		window.setTimeout(() => setAiCopied(false), 1600);
	};

	return (
		<div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12.5px] text-fg-3">
			<button
				type="button"
				onClick={copyForAI}
				className="inline-flex items-center gap-1 transition-colors hover:text-fg"
			>
				{aiCopied ? <Check className="size-3.5 text-success" /> : <Sparkles className="size-3.5" />}
				{aiCopied ? tx("已复制给 AI", "Copied for AI") : tx("复制给 AI", "Copy for AI")}
			</button>
			<span aria-hidden>·</span>
			<button
				type="button"
				onClick={() => copySkill(skillCmd)}
				className="inline-flex items-center gap-1 font-mono text-[12px] transition-colors hover:text-fg"
			>
				{skillCopied && <Check className="size-3.5 text-success" />}
				{skillCmd}
			</button>
			<span aria-hidden>·</span>
			<a href="/llms.txt" className="transition-colors hover:text-fg">
				llms.txt
			</a>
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
					{tx("安静、柔软、有手感的界面组件。", "Quiet, soft, tactile UI components.")}
				</p>
				<div className="mt-8 flex w-full max-w-[320px] flex-col items-stretch gap-2.5 sm:w-auto sm:max-w-none sm:flex-row sm:items-center">
					<Button variant="solid" size="lg" asChild>
						<Link to="/docs">{tx("开始使用", "Get started")}</Link>
					</Button>
					<InstallCommand command="npm i @pawkit/ui" className="h-11 sm:w-68" />
				</div>
				<AgentBar />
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
				<Cell to="juicy-button" label="Juicy Button" className="md:col-span-3 lg:col-span-4">
					<JuicyButtonDemo />
				</Cell>
				<Cell to="tabs" label="Tabs · Avatar" className="md:col-span-3 lg:col-span-4">
					<TabsAvatar />
				</Cell>
				<Cell to="empty-state" label="Empty State" className="md:col-span-3 lg:col-span-4">
					<Card className="w-64 p-0">
						<EmptyState
							title={tx("还没有书签", "No bookmarks yet")}
							description={tx("把常看的页面收进来。", "Save the pages you come back to.")}
							action={
								<Button size="sm" variant="primary">
									<Plus /> {tx("添加", "Add")}
								</Button>
							}
						/>
					</Card>
				</Cell>
				<Cell to="tooltip" label="Tooltip" className="md:col-span-3 lg:col-span-6 sm:min-h-[200px]">
					<TooltipDemo />
				</Cell>
				<Cell
					to="menu"
					label="Menu · Popover · Dialog · Command · Toast"
					className="md:col-span-6 lg:col-span-6 sm:min-h-[200px]"
				>
					<Overlays />
				</Cell>
			</section>

			<footer className="pt-16 text-center text-[13px] text-fg-3">
				{tx("由 ", "Made by ")}
				<a href="https://dogxi.me" className="text-fg-2 hover:text-fg">
					Dogxi
				</a>
				{tx(
					" 在想成为 UI 设计大佬的第 1147 天做成。",
					" on day 1147 of wanting to become a great UI designer.",
				)}
			</footer>
		</main>
	);
}
