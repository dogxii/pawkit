import { Bold, Code, Italic, Link, Strikethrough, Underline } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipProvider } from "@/registry/ui/tooltip";
import { tx } from "../i18n";

export default function TooltipDemo() {
	const tools = [
		{ icon: Bold, label: tx("粗体", "Bold"), key: "⌘B" },
		{ icon: Italic, label: tx("斜体", "Italic"), key: "⌘I" },
		{ icon: Underline, label: tx("下划线", "Underline"), key: "⌘U" },
		{ icon: Strikethrough, label: tx("删除线", "Strikethrough"), key: "⇧⌘X" },
		{ icon: Code, label: tx("代码", "Code"), key: "⌘E" },
		{ icon: Link, label: tx("链接", "Link"), key: "⌘K" },
	];
	return (
		<TooltipProvider>
			<div className="flex gap-0.5 rounded-xl bg-surface p-1 shadow-card">
				{tools.map(({ icon: Icon, label, key }) => (
					<Tooltip key={label} content={label} shortcut={key}>
						<Button variant="ghost" size="icon" aria-label={label}>
							<Icon />
						</Button>
					</Tooltip>
				))}
			</div>
		</TooltipProvider>
	);
}
