import { Link } from "react-router-dom";
import { components } from "@/registry/registry";
import { CodeBlock, InstallCommand } from "../components/code";

export function GettingStarted() {
	return (
		<article className="animate-pk-in space-y-10 text-[15px] text-fg-2 leading-relaxed">
			<header className="space-y-2">
				<h1 className="font-semibold text-[28px] text-fg tracking-tight">开始使用</h1>
				<p>
					PawKit 不是一个 npm 包。组件通过 shadcn CLI 直接复制进你的项目 ——
					代码归你，想怎么改就怎么改。
				</p>
			</header>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">准备</h2>
				<p>一个 React + Tailwind CSS v4 项目，并且跑过一次 shadcn 初始化。</p>
				<CodeBlock lang="bash" code="npx shadcn@latest init" />
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">主题</h2>
				<p>先装设计 token，然后在全局 CSS 里紧跟 Tailwind 引入。</p>
				<InstallCommand name="theme" />
				<CodeBlock lang="css" code={`@import "tailwindcss";\n@import "./styles/pawkit.css";`} />
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">组件</h2>
				<p>
					需要什么就加什么，比如{" "}
					<Link to="/docs/switch" className="text-fg underline decoration-fg-3 underline-offset-4">
						Switch
					</Link>
					：
				</p>
				<InstallCommand name="switch" />
				<p>目前共有 {components.length} 个组件。</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">小狗</h2>
				<p>
					想让你的网站也住一只？
					<Link
						to="/docs/pixel-pup"
						className="text-fg underline decoration-fg-3 underline-offset-4"
					>
						Pixel Pup
					</Link>{" "}
					可以换颜色、换成小猫、改叫声。
				</p>
				<InstallCommand name="pixel-pup" />
			</section>

			<section className="space-y-3">
				<h2 className="font-semibold text-[17px] text-fg">给 Agent</h2>
				<p>
					把{" "}
					<a href="/llms.txt" className="text-fg underline decoration-fg-3 underline-offset-4">
						/llms.txt
					</a>{" "}
					丢给你的 Agent。里面有全部组件的安装地址和设计原则，它会知道什么该删、什么该留。
				</p>
			</section>
		</article>
	);
}
