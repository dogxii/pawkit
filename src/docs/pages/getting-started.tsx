import { Link } from "react-router-dom";
import { components } from "@/registry/registry";
import { CodeBlock, InstallCommand } from "../components/code";
import { tx, useLang } from "../i18n";

const link = "text-fg underline decoration-fg-3 underline-offset-4";
const inlineCode = "font-mono text-[13px] text-fg";

const REGISTRIES = `{
  "registries": {
    "@pawkit": "https://ui.dogxi.me/r/{name}.json"
  }
}`;

const USAGE = `import { Switch } from "@pawkit/ui";

export function Settings() {
  return <Switch defaultChecked aria-label="Wi-Fi" />;
}`;

const ELEMENTS_HTML = `<link rel="stylesheet" href="/node_modules/@pawkit/elements/pawkit.css" />
<script type="module">import "@pawkit/elements";</script>

<button class="pk-button" data-variant="primary">Save</button>
<pk-segmented><button data-active>Day</button><button>Week</button></pk-segmented>

<button class="pk-button" commandfor="hi" command="show-modal">Open</button>
<dialog id="hi" class="pk-dialog" closedby="any">
  <h2 class="pk-dialog-title">Hello</h2>
</dialog>`;

const SKILL = `npx skills add dogxii/pawkit
# or manually for Claude Code:
mkdir -p ~/.claude/skills/pawkit && curl -sL https://ui.dogxi.me/skill.md -o ~/.claude/skills/pawkit/SKILL.md`;

export function GettingStarted() {
	const lang = useLang();
	return (
		<article className="animate-pk-in space-y-10 text-[15px] text-fg-2 leading-relaxed">
			<header className="space-y-2">
				<h1 className="font-semibold text-[28px] text-fg tracking-tight">
					{tx("开始使用", "Get started")}
				</h1>
				<p>
					{tx(
						"React 项目可直接装包使用，也能用 shadcn 把源码拷进仓库自由修改；非 React 项目可以使用 @pawkit/elements。",
						"Use the npm package in React, copy the source into your repo with shadcn, or drop in @pawkit/elements without React.",
					)}
				</p>
			</header>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">{tx("安装", "Install")}</h2>
				<p>{tx("需要 React 19 与 Tailwind CSS v4。", "Requires React 19 and Tailwind CSS v4.")}</p>
				<InstallCommand command="npm i @pawkit/ui" />
				<p>
					{tx("在全局样式中紧跟 Tailwind 引入：", "Import the stylesheet right after Tailwind:")}
				</p>
				<CodeBlock lang="css" code={`@import "tailwindcss";\n@import "@pawkit/ui/styles.css";`} />
				<p>
					{tx("直接引入组件即可，例如 ", "Import any component directly, such as ")}
					<Link to="/docs/switch" className={link}>
						Switch
					</Link>
					{tx(`（共 ${components.length} 个组件）：`, ` (${components.length} components):`)}
				</p>
				<CodeBlock code={USAGE} />
				<p>
					{tx(
						'深色模式：在 <html> 上添加 class="dark"。自定义主题：覆盖 --pk-accent 与 --pk-radius。',
						'Dark mode: add class="dark" on <html>. Retheme by overriding --pk-accent and --pk-radius.',
					)}
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">
					{tx("拷贝源码：shadcn", "Copy the source: shadcn")}
				</h2>
				<p>
					{tx(
						"先拉取主题 token，再按需把组件源码放进 components/ui 自行定制：",
						"Add the theme tokens once, then pull any component into components/ui to customize freely:",
					)}
				</p>
				<InstallCommand name="theme" />
				<CodeBlock lang="css" code={`@import "tailwindcss";\n@import "./styles/pawkit.css";`} />
				<InstallCommand name="switch" />
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">
					{tx("无框架方案：@pawkit/elements", "Without React: @pawkit/elements")}
				</h2>
				<p>
					{tx(
						"适用于 Astro、原生 HTML、Vue、Svelte 或浏览器扩展：同一套视觉语言，提供纯 CSS 组件类与约 4 KB 的轻量自定义元素，基于原生 <dialog> 与 [popover] 渐进增强。",
						"For Astro, plain HTML, Vue, Svelte, or browser extensions: the same tokens as plain CSS classes plus ~4 KB of light-DOM custom elements on top of native <dialog> and [popover].",
					)}
				</p>
				<InstallCommand command="npm i @pawkit/elements" />
				<CodeBlock lang="html" code={ELEMENTS_HTML} />
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">
					{tx("角落里的小狗", "The corner pup")}
				</h2>
				<p>
					{tx("想在自己的网站角落也养一只？", "Want one resting in the corner of your site? ")}
					<Link to="/docs/pixel-pup" className={link}>
						Pixel Pup
					</Link>
					{tx(
						" 支持切换猫狗、更换毛色和自定义叫声。",
						" switches between dog and cat, with custom coats and barks.",
					)}
				</p>
				<CodeBlock
					code={`import { PixelPup } from "@pawkit/ui";\n\n<PixelPup species="cat" palette="midnight" />`}
				/>
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">{tx("配合 Agent 使用", "For agents")}</h2>
				<p>
					{tx(
						"每个组件页右上角都有「复制给 AI」，一键复制安装命令、用法示例与完整源码。",
						"Every component page has “Copy for AI” in the top right — install command, usage, and full source in one paste.",
					)}
				</p>
				{lang === "zh" ? (
					<p>
						在 <code className={inlineCode}>components.json</code> 中配置{" "}
						<code className={inlineCode}>@pawkit</code> 命名空间后，可直接用短名称添加组件：
					</p>
				) : (
					<p>
						Register <code className={inlineCode}>@pawkit</code> in{" "}
						<code className={inlineCode}>components.json</code> to add components by short name:
					</p>
				)}
				<CodeBlock code={REGISTRIES} lang="json" />
				<CodeBlock code="npx shadcn@latest add @pawkit/button @pawkit/list" lang="bash" />
				<p>
					{tx(
						"接入 shadcn MCP 后，Agent 可以自行检索、预览并安装组件：",
						"Pair with the shadcn MCP server so agents can browse and install components directly:",
					)}
				</p>
				<CodeBlock code="npx shadcn@latest mcp init --client claude" lang="bash" />
				<p>
					{tx(
						"安装 PawKit Skill，让 Agent 在编写界面时自动遵循这套设计规范：",
						"Install the PawKit skill so agents follow these design rules whenever they build UI:",
					)}
				</p>
				<CodeBlock code={SKILL} lang="bash" />
				<p>
					{tx("纯文本文档：", "Plain-text docs: ")}
					<a href="/llms.txt" className={link}>
						/llms.txt
					</a>
					{tx("（目录索引）、", " (index), ")}
					<a href="/llms-full.txt" className={link}>
						/llms-full.txt
					</a>
					{tx(
						"（全量合集），在任意组件路径后加 .md 即可读取单页 Markdown。",
						" (full bundle), or append .md to any component URL.",
					)}
				</p>
			</section>
		</article>
	);
}
