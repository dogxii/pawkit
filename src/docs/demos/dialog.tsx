import { Button } from "@/registry/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogTitle,
	DialogTrigger,
} from "@/registry/ui/dialog";
import { toast } from "@/registry/ui/toast";
import { tx } from "../i18n";

export default function DialogDemo() {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="surface">{tx("删除项目", "Delete project")}</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogTitle>{tx("删除「PawKit」？", "Delete “PawKit”?")}</DialogTitle>
				<DialogDescription>
					{tx(
						"项目里的 25 个组件会一起消失。这个操作无法撤销。",
						"All 25 components go with it. This can’t be undone.",
					)}
				</DialogDescription>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="ghost">{tx("取消", "Cancel")}</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button
							variant="danger"
							onClick={() => toast(tx("骗你的，没删 🐕", "Just kidding, nothing was deleted 🐕"))}
						>
							{tx("删除", "Delete")}
						</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
