import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { components } from "@/registry/registry";
import { Button } from "@/registry/ui/button";
import { PupSprite } from "@/registry/ui/pixel-pup";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { CodeBlock, InstallCommand } from "../components/code";
import { getDemo } from "../demos";
import { describe, getLang, localize, tx } from "../i18n";
import { toNpm } from "../localize";

export function Stage({
	children,
	className = "",
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div className={`grid place-items-center rounded-3xl bg-stage p-8 ${className}`}>
			{children}
		</div>
	);
}

/** Copies the component's Markdown page (install, usage, full source) for pasting into an agent. */
function CopyForAI({ name }: { name: string }) {
	const [state, setState] = React.useState<"idle" | "copied">("idle");
	const copy = async () => {
		// Write via a promise so Safari keeps the user gesture across the fetch.
		await navigator.clipboard.write([
			new ClipboardItem({
				"text/plain": fetch(`/docs/${name}.md`)
					.then((r) => r.text())
					.then((t) => new Blob([t], { type: "text/plain" })),
			}),
		]);
		setState("copied");
		window.setTimeout(() => setState("idle"), 1600);
	};
	return (
		<Button variant="ghost" size="sm" onClick={copy} className="shrink-0 text-fg-2">
			{state === "copied" ? <Check className="text-success" /> : <Sparkles />}
			{state === "copied" ? tx("已复制", "Copied") : tx("复制给 AI", "Copy for AI")}
		</Button>
	);
}

/** The pup grew up and moved out: more species, accessories, one-line embed. */
function PawPalLink() {
	return (
		<a
			href="https://pet.dogxi.me"
			className="group flex items-center gap-4 rounded-2xl bg-fill px-4 py-3.5 transition-colors hover:bg-fill-hover"
		>
			<PupSprite species="cat" palette="midnight" pose="sit" size={2} />
			<span className="flex-1 text-[14px] text-fg-2">
				<span className="font-medium text-fg">PawPal</span>{" "}
				{tx(
					"· 小兔、配饰、一行代码放进任何网站。",
					"· Bunnies, accessories, and a one-line embed for any site.",
				)}
			</span>
			<ArrowUpRight className="size-4 text-fg-3 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
		</a>
	);
}

export function ComponentPage() {
	const { name = "" } = useParams();
	const i = components.findIndex((c) => c.name === name);
	const entry = components[i];
	const demo = getDemo(name);
	const [tab, setTab] = React.useState<"preview" | "code">("preview");

	if (!entry || !demo)
		return <p className="text-fg-2">{tx("没有这个组件。", "No such component.")}</p>;
	const { Demo } = demo;
	const prev = components[i - 1];
	const next = components[i + 1];

	return (
		<article key={name} className="animate-pk-in space-y-10">
			<header className="space-y-2">
				<div className="flex items-center justify-between gap-4">
					<h1 className="font-semibold text-[28px] tracking-tight">{entry.title}</h1>
					<CopyForAI name={entry.name} />
				</div>
				<p className="text-[15px] text-fg-2">{describe(entry)}</p>
			</header>

			<section className="space-y-3">
				<SegmentedControl
					aria-label={tx("视图", "View")}
					size="sm"
					value={tab}
					onValueChange={setTab}
					options={[
						{ value: "preview", label: tx("预览", "Preview") },
						{ value: "code", label: tx("代码", "Code") },
					]}
				/>
				{tab === "preview" ? (
					<Stage className="min-h-[340px]">
						<Demo />
					</Stage>
				) : (
					<CodeBlock code={toNpm(localize(demo.code, getLang()))} maxHeight={460} />
				)}
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px]">{tx("安装", "Install")}</h2>
				<InstallCommand command="npm i @pawkit/ui" />
				<p className="pt-2 text-[13px] text-fg-3">
					{tx(
						"想改源码？用 shadcn 把它复制进你的项目：",
						"Want to edit the source? Copy it into your project with shadcn:",
					)}
				</p>
				<InstallCommand name={entry.name} />
			</section>

			{entry.name === "pixel-pup" && <PawPalLink />}

			{demo.source && (
				<details className="group space-y-3">
					<summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-[17px]">
						{tx("源码", "Source")}
						<ArrowRight className="size-4 text-fg-3 transition-transform duration-300 ease-spring group-open:rotate-90" />
					</summary>
					<CodeBlock code={demo.source} maxHeight={560} className="mt-3" />
				</details>
			)}

			<nav className="flex justify-between gap-4 pt-6 text-[14px]">
				{prev ? (
					<Link
						to={`/docs/${prev.name}`}
						className="group flex items-center gap-1.5 text-fg-2 hover:text-fg"
					>
						<ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
						{prev.title}
					</Link>
				) : (
					<span />
				)}
				{next && (
					<Link
						to={`/docs/${next.name}`}
						className="group flex items-center gap-1.5 text-fg-2 hover:text-fg"
					>
						{next.title}
						<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
					</Link>
				)}
			</nav>
		</article>
	);
}
