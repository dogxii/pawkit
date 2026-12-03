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
import { tx } from "../i18n";

export default function MenuDemo() {
	const [pinned, setPinned] = React.useState(true);
	return (
		<Menu>
			<MenuTrigger asChild>
				<Button variant="surface" size="icon" aria-label={tx("更多", "More")}>
					<Ellipsis />
				</Button>
			</MenuTrigger>
			<MenuContent align="end">
				<MenuItem shortcut="⌘E">
					<Pencil /> {tx("编辑", "Edit")}
				</MenuItem>
				<MenuItem shortcut="⌘D">
					<Copy /> {tx("创建副本", "Duplicate")}
				</MenuItem>
				<MenuSub>
					<MenuSubTrigger>
						<Share /> {tx("分享", "Share")}
					</MenuSubTrigger>
					<MenuSubContent>
						<MenuItem>
							<Link /> {tx("复制链接", "Copy link")}
						</MenuItem>
						<MenuItem>{tx("发到 X", "Post to X")}</MenuItem>
					</MenuSubContent>
				</MenuSub>
				<MenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
					{tx("置顶", "Pin")}
				</MenuCheckboxItem>
				<MenuSeparator />
				<MenuItem destructive shortcut="⌫">
					<Trash2 /> {tx("删除", "Delete")}
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}
