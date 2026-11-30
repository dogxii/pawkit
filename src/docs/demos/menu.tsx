import { Copy, Ellipsis, Link, Pencil, Share, Trash2 } from "lucide-react";
import * as React from "react";
import { Button } from "@/registry/ui/button";
import {
	Menu,
	MenuCheckboxItem,
	MenuContent,
	MenuItem,
	MenuSeparator,
	MenuSub,
	MenuSubContent,
	MenuSubTrigger,
	MenuTrigger,
} from "@/registry/ui/menu";

export default function MenuDemo() {
	const [pinned, setPinned] = React.useState(true);
	return (
		<Menu>
			<MenuTrigger asChild>
				<Button variant="surface" size="icon" aria-label="更多">
					<Ellipsis />
				</Button>
			</MenuTrigger>
			<MenuContent align="end">
				<MenuItem shortcut="⌘E">
					<Pencil /> 编辑
				</MenuItem>
				<MenuItem shortcut="⌘D">
					<Copy /> 复制
				</MenuItem>
				<MenuSub>
					<MenuSubTrigger>
						<Share /> 分享
					</MenuSubTrigger>
					<MenuSubContent>
						<MenuItem>
							<Link /> 复制链接
						</MenuItem>
						<MenuItem>发到 X</MenuItem>
					</MenuSubContent>
				</MenuSub>
				<MenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
					置顶
				</MenuCheckboxItem>
				<MenuSeparator />
				<MenuItem destructive shortcut="⌫">
					<Trash2 /> 删除
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}
