import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { components } from "@/registry/registry";
import { Button } from "@/registry/ui/button";
import { PupSprite } from "@/registry/ui/pixel-pup";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { CodeBlock, copyUrlText, InstallCommand } from "../components/code";
import { getDemo } from "../demos";
import { ELEMENTS_SNIPPETS } from "../elements-snippets";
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
		await copyUrlText(`/docs/${name}.md`);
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
					"· 更多萌宠与配饰，一行代码挂进任意网站。",
					"· Bunnies, accessories, and a one-line embed for any site.",
				)}
			</span>
			<ArrowUpRight className="size-4 text-fg-3 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
		</a>
	);
}

const textCache = new Map<string, string>();
function useLazyText(
	key: string,
	load: (() => Promise<string>) | null | undefined,
	active: boolean,
) {
	const [text, setText] = React.useState<string | null>(() => textCache.get(key) ?? null);
	React.useEffect(() => {
		const cached = textCache.get(key);
		if (cached !== undefined) {
			setText(cached);
			return;
		}
		setText(null);
		if (!active || !load) return;
		let alive = true;
		load().then((value) => {
			textCache.set(key, value);
			if (alive) setText(value);
		});
		return () => {
			alive = false;
		};
	}, [key, load, active]);
	return text;
}

export function ComponentPage() {
	const { name = "" } = useParams();
	const i = components.findIndex((c) => c.name === name);
	const entry = components[i];
	const demo = React.useMemo(() => getDemo(name), [name]);
	const rawHtml = ELEMENTS_SNIPPETS[name];
	const [tab, setTab] = React.useState<"preview" | "code" | "html">("preview");
	// Which page's Source section is open; the <details> remounts per page, so this follows it.
	const [sourceOpenFor, setSourceOpenFor] = React.useState<string | null>(null);

	const activeTab = tab === "html" && !rawHtml ? "preview" : tab;
	const codeText = useLazyText(`code:${name}`, demo?.loadCode, activeTab === "code");
	const sourceText = useLazyText(`source:${name}`, demo?.loadSource, sourceOpenFor === name);

	if (!entry || !demo)
		return <p className="text-fg-2">{tx("没有这个组件。", "No such component.")}</p>;
	const { Demo } = demo;
	const lang = getLang();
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
					value={activeTab}
					onValueChange={setTab}
					options={
						rawHtml
							? [
									{ value: "preview" as const, label: tx("预览", "Preview") },
									{ value: "code" as const, label: "React" },
									{ value: "html" as const, label: "HTML" },
								]
							: [
									{ value: "preview" as const, label: tx("预览", "Preview") },
									{ value: "code" as const, label: tx("代码", "Code") },
								]
					}
				/>
				{activeTab === "preview" ? (
					<Stage className="min-h-[340px]">
						<Demo />
					</Stage>
				) : activeTab === "html" && rawHtml ? (
					<CodeBlock lang="html" code={localize(rawHtml, lang)} maxHeight={460} />
				) : codeText !== null ? (
					<CodeBlock code={toNpm(localize(codeText, lang))} maxHeight={460} />
				) : (
					<div className="h-40 animate-pulse rounded-xl bg-fill" />
				)}
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px]">{tx("安装", "Install")}</h2>
				{activeTab === "html" ? (
					<InstallCommand command="npm i @pawkit/elements" />
				) : (
					<>
						<InstallCommand command="npm i @pawkit/ui" />
						<p className="pt-2 text-[13px] text-fg-3">
							{tx(
								"需要直接改源码？用 shadcn 拉进项目即可：",
								"Need to customize the internals? Pull the source in with shadcn:",
							)}
						</p>
						<InstallCommand name={entry.name} />
					</>
				)}
			</section>

			{entry.name === "pixel-pup" && <PawPalLink />}

			{demo.loadSource && (
				<details
					className="group space-y-3"
					onToggle={(e) => {
						if (e.currentTarget.open) setSourceOpenFor(name);
					}}
				>
					<summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-[17px]">
						{tx("源码", "Source")}
						<ArrowRight className="size-4 text-fg-3 transition-transform duration-300 ease-spring group-open:rotate-90" />
					</summary>
					{sourceText !== null ? (
						<CodeBlock code={sourceText} maxHeight={560} className="mt-3" />
					) : (
						<div className="mt-3 h-40 animate-pulse rounded-xl bg-fill" />
					)}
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
