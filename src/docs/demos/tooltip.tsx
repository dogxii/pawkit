import { Bold, Code, Italic, Link, Strikethrough, Underline } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipProvider } from "@/registry/ui/tooltip";

const tools = [
	{ icon: Bold, label: "粗体", key: "⌘B" },
	{ icon: Italic, label: "斜体", key: "⌘I" },
	{ icon: Underline, label: "下划线", key: "⌘U" },
	{ icon: Strikethrough, label: "删除线", key: "⇧⌘X" },
	{ icon: Code, label: "代码", key: "⌘E" },
	{ icon: Link, label: "链接", key: "⌘K" },
];

export default function TooltipDemo() {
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
