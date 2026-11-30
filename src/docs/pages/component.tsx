import { ArrowLeft, ArrowRight } from "lucide-react";
import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { components } from "@/registry/registry";
import { SegmentedControl } from "@/registry/ui/segmented-control";
import { CodeBlock, InstallCommand } from "../components/code";
import { getDemo } from "../demos";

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

export function ComponentPage() {
	const { name = "" } = useParams();
	const i = components.findIndex((c) => c.name === name);
	const entry = components[i];
	const demo = getDemo(name);
	const [tab, setTab] = React.useState<"预览" | "代码">("预览");

	if (!entry || !demo) return <p className="text-fg-2">没有这个组件。</p>;
	const { Demo } = demo;
	const prev = components[i - 1];
	const next = components[i + 1];

	return (
		<article key={name} className="animate-pk-in space-y-10">
			<header className="space-y-2">
				<h1 className="font-semibold text-[28px] tracking-tight">{entry.title}</h1>
				<p className="text-[15px] text-fg-2">{entry.description}</p>
			</header>

			<section className="space-y-3">
				<SegmentedControl
					aria-label="视图"
					size="sm"
					value={tab}
					onValueChange={setTab}
					options={["预览", "代码"]}
				/>
				{tab === "预览" ? (
					<Stage className="min-h-[340px]">
						<Demo />
					</Stage>
				) : (
					<CodeBlock code={demo.code} maxHeight={460} />
				)}
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px]">安装</h2>
				<InstallCommand name={entry.name} />
			</section>

			{demo.source && (
				<details className="group space-y-3">
					<summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-[17px]">
						源码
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
