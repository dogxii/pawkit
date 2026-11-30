import { Link } from "react-router-dom";
import { components } from "@/registry/registry";
import { CodeBlock, InstallCommand } from "../components/code";
import { tx } from "../i18n";

const link = "text-fg underline decoration-fg-3 underline-offset-4";

const REGISTRIES = `{
  "registries": {
    "@pawkit": "https://ui.dogxi.me/r/{name}.json"
  }
}`;

const USAGE = `import { Switch } from "@pawkit/ui";

export function Settings() {
  return <Switch defaultChecked aria-label="Wi-Fi" />;
}`;

const SKILL = `mkdir -p ~/.claude/skills/pawkit
curl -o ~/.claude/skills/pawkit/SKILL.md https://ui.dogxi.me/skill.md`;

export function GettingStarted() {
	return (
		<article className="animate-pk-in space-y-10 text-[15px] text-fg-2 leading-relaxed">
			<header className="space-y-2">
				<h1 className="font-semibold text-[28px] text-fg tracking-tight">
					{tx("开始使用", "Get started")}
				</h1>
				<p>
					{tx(
						"两种用法：装 npm 包直接 import，升级只要一行；或者用 shadcn 把源码复制进项目，代码归你，想怎么改就怎么改。",
						"Two ways in: install the npm package and import, upgrades are one line; or copy the source into your project with shadcn and change it however you like.",
					)}
				</p>
			</header>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">{tx("安装", "Install")}</h2>
				<p>{tx("需要 React 19 和 Tailwind CSS v4。", "Needs React 19 and Tailwind CSS v4.")}</p>
				<InstallCommand command="npm i @pawkit/ui" />
				<p>
					{tx(
						"在全局 CSS 里紧跟 Tailwind 引入样式：",
						"Import the styles right after Tailwind in your global CSS:",
					)}
				</p>
				<CodeBlock lang="css" code={`@import "tailwindcss";\n@import "@pawkit/ui/styles.css";`} />
				<p>
					{tx("然后直接用，比如 ", "Then use anything, like ")}
					<Link to="/docs/switch" className={link}>
						Switch
					</Link>
					{tx(
						`。目前共有 ${components.length} 个组件。`,
						`. ${components.length} components so far.`,
					)}
				</p>
				<CodeBlock code={USAGE} />
				<p>
					{tx(
						'深色模式：给 <html> 加 class="dark"。换主题：覆盖 --pk-accent 和 --pk-radius。',
						'Dark mode: add class="dark" to <html>. Retheme by overriding --pk-accent and --pk-radius.',
					)}
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">
					{tx("想改源码：用 shadcn", "Own the source: shadcn")}
				</h2>
				<p>
					{tx(
						"组件会被复制进 components/ui，变成你自己的代码。先装主题 token，再按需添加：",
						"Components get copied into components/ui and become your code. Install the theme tokens, then add what you need:",
					)}
				</p>
				<InstallCommand name="theme" />
				<CodeBlock lang="css" code={`@import "tailwindcss";\n@import "./styles/pawkit.css";`} />
				<InstallCommand name="switch" />
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">{tx("小狗", "The pup")}</h2>
				<p>
					{tx("想让你的网站也住一只？", "Want one living on your site too? ")}
					<Link to="/docs/pixel-pup" className={link}>
						Pixel Pup
					</Link>
					{tx(
						" 可以换颜色、换成小猫、改叫声。",
						" comes in different colors, can be a cat, and barks whatever you like.",
					)}
				</p>
				<CodeBlock
					code={`import { PixelPup } from "@pawkit/ui";\n\n<PixelPup species="cat" palette="midnight" />`}
				/>
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">{tx("给 Agent", "For agents")}</h2>
				<p>
					{tx(
						"每个组件页右上角都有「复制给 AI」：安装命令、用法和完整源码，一次粘贴进对话。",
						"Every component page has “Copy for AI” in the corner: install command, usage and full source, ready to paste.",
					)}
				</p>
				<p>
					{tx("在 ", "Register ")}
					<code className="font-mono text-[13px] text-fg">{tx("components.json", "@pawkit")}</code>
					{tx(" 里注册 ", " in ")}
					<code className="font-mono text-[13px] text-fg">{tx("@pawkit", "components.json")}</code>
					{tx(
						"，之后你和 Agent 都能用短名字安装：",
						" and both you and your agent can install by short name:",
					)}
				</p>
				<CodeBlock code={REGISTRIES} lang="json" />
				<CodeBlock code="npx shadcn@latest add @pawkit/button @pawkit/list" lang="bash" />
				<p>
					{tx(
						"再接上 shadcn MCP，Agent 就能直接搜索、查看、安装 PawKit 的组件：",
						"Add the shadcn MCP server and your agent can search, browse and install PawKit components on its own:",
					)}
				</p>
				<CodeBlock code="npx shadcn@latest mcp init --client claude" lang="bash" />
				<p>
					{tx(
						"用 Claude Code？装上 PawKit skill，它会在写 UI 时自动遵守设计规则：",
						"Using Claude Code? Install the PawKit skill and it follows the design rules whenever it builds UI:",
					)}
				</p>
				<CodeBlock code={SKILL} lang="bash" />
				<p>
					{tx("其他 Agent：", "Any other agent: ")}
					<a href="/llms.txt" className={link}>
						/llms.txt
					</a>
					{tx(" 是索引，", " is the index, ")}
					<a href="/llms-full.txt" className={link}>
						/llms-full.txt
					</a>
					{tx(
						" 是全部内容，任何组件页加上 .md 就是它的 Markdown 版。",
						" has everything, and any component URL + .md gives its Markdown.",
					)}
				</p>
			</section>
		</article>
	);
}
