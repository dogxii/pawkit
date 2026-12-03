import { Check, Copy } from "lucide-react";
import * as React from "react";
import { cn } from "@/registry/lib/utils";
import { Button } from "@/registry/ui/button";
import { Tooltip } from "@/registry/ui/tooltip";
import { tx } from "../i18n";

export type Pm = "npm" | "pnpm" | "bun";
const PM_KEY = "pk-pm";
const PM_ORDER: Pm[] = ["npm", "pnpm", "bun"];
const pmListeners = new Set<() => void>();

function readPm(): Pm {
	try {
		const v = localStorage.getItem(PM_KEY);
		if (v === "npm" || v === "pnpm" || v === "bun") return v;
	} catch {}
	return "npm";
}

let currentPm: Pm = typeof window !== "undefined" ? readPm() : "npm";

export function setPm(next: Pm) {
	if (next === currentPm) return;
	currentPm = next;
	try {
		localStorage.setItem(PM_KEY, next);
	} catch {}
	for (const l of pmListeners) l();
}

export function usePm(): Pm {
	return React.useSyncExternalStore(
		(cb) => {
			pmListeners.add(cb);
			return () => pmListeners.delete(cb);
		},
		() => currentPm,
		() => "npm",
	);
}

export function adaptPm(cmd: string, pm: Pm): string {
	if (pm === "npm") return cmd;
	if (cmd.startsWith("npm i ")) {
		const pkg = cmd.slice(6);
		return pm === "pnpm" ? `pnpm add ${pkg}` : `bun add ${pkg}`;
	}
	if (cmd.startsWith("npx ")) {
		const rest = cmd.slice(4);
		return pm === "pnpm" ? `pnpm dlx ${rest}` : `bunx ${rest}`;
	}
	return cmd;
}

let highlighter: Promise<(code: string, lang: string) => Promise<string>> | null = null;
function getHighlighter() {
	highlighter ??= Promise.all([
		import("shiki/core"),
		import("shiki/engine/javascript"),
		import("shiki/langs/tsx.mjs"),
		import("shiki/langs/bash.mjs"),
		import("shiki/langs/css.mjs"),
		import("shiki/langs/json.mjs"),
		import("shiki/themes/github-light.mjs"),
		import("shiki/themes/github-dark-dimmed.mjs"),
	]).then(
		async ([
			{ createHighlighterCore },
			{ createJavaScriptRegexEngine },
			tsx,
			bash,
			css,
			json,
			light,
			dark,
		]) => {
			const h = await createHighlighterCore({
				engine: createJavaScriptRegexEngine(),
				themes: [light.default, dark.default],
				langs: [tsx.default, bash.default, css.default, json.default],
			});
			let htmlLoaded = false;
			return async (code: string, lang: string) => {
				if (lang === "html" && !htmlLoaded) {
					await h.loadLanguage((await import("shiki/langs/html.mjs")).default);
					htmlLoaded = true;
				}
				return h.codeToHtml(code, {
					lang,
					themes: { light: "github-light", dark: "github-dark-dimmed" },
					defaultColor: "light",
				});
			};
		},
	);
	return highlighter;
}

export function useCopy() {
	const [copied, setCopied] = React.useState(false);
	const copy = (text: string) => {
		navigator.clipboard.writeText(text);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1400);
	};
	return { copied, copy };
}

/** Writes fetched text via a promise so Safari keeps the user gesture across the fetch. */
export function copyUrlText(url: string) {
	return navigator.clipboard.write([
		new ClipboardItem({
			"text/plain": fetch(url)
				.then((r) => r.text())
				.then((t) => new Blob([t], { type: "text/plain" })),
		}),
	]);
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
	const { copied, copy } = useCopy();
	return (
		<Tooltip content={copied ? tx("已复制", "Copied") : tx("复制", "Copy")}>
			<Button variant="ghost" size="icon-sm" className={className} onClick={() => copy(text)}>
				<span className="relative size-3.5">
					<Copy
						className={cn(
							"absolute inset-0 transition-[scale,opacity] duration-200 ease-spring",
							copied && "scale-50 opacity-0",
						)}
					/>
					<Check
						className={cn(
							"absolute inset-0 text-success transition-[scale,opacity] duration-200 ease-spring",
							!copied && "scale-50 opacity-0",
						)}
					/>
				</span>
			</Button>
		</Tooltip>
	);
}

export function CodeBlock({
	code,
	lang = "tsx",
	className,
	maxHeight,
}: {
	code: string;
	lang?: string;
	className?: string;
	maxHeight?: number;
}) {
	const [html, setHtml] = React.useState<string | null>(null);
	React.useEffect(() => {
		let live = true;
		getHighlighter().then((hl) => hl(code.trim(), lang).then((out) => live && setHtml(out)));
		return () => {
			live = false;
		};
	}, [code, lang]);
	return (
		<div className={cn("group relative rounded-xl bg-fill/60", className)}>
			<CopyButton
				text={code.trim()}
				className="absolute top-2 right-2 z-10 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
			/>
			<div className="overflow-auto px-4 py-3.5" style={{ maxHeight }}>
				{html ? (
					// biome-ignore lint/security/noDangerouslySetInnerHtml: shiki output
					<div dangerouslySetInnerHTML={{ __html: html }} />
				) : (
					<pre className="font-mono text-[12.5px] text-fg-2 leading-[1.7]">{code.trim()}</pre>
				)}
			</div>
		</div>
	);
}

export function InstallCommand({
	name,
	command,
	className,
}: {
	name?: string;
	command?: string;
	className?: string;
}) {
	const pm = usePm();
	const origin = location.origin.includes("localhost") ? "https://ui.dogxi.me" : location.origin;
	const raw = command ?? `npx shadcn@latest add ${origin}/r/${name}.json`;
	const cmd = adaptPm(raw, pm);
	const nextPm = PM_ORDER[(PM_ORDER.indexOf(pm) + 1) % PM_ORDER.length];

	return (
		<div
			className={cn(
				"flex h-10 items-center gap-2 rounded-xl bg-fill/60 pr-1.5 pl-3.5 text-left font-mono text-[12.5px]",
				className,
			)}
		>
			<span className="text-fg-3">$</span>
			<span className="min-w-0 flex-1 truncate text-fg-2">{cmd}</span>
			<Tooltip content={`${pm} → ${nextPm}`}>
				<button
					type="button"
					onClick={() => setPm(nextPm)}
					className="rounded-md px-1.5 py-0.5 font-sans font-medium text-[11px] text-fg-3 transition-colors hover:bg-fill hover:text-fg"
				>
					{pm}
				</button>
			</Tooltip>
			<CopyButton text={cmd} />
		</div>
	);
}
