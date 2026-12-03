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
						"里面的组件与配置都会一并清空，无法撤销。",
						"Everything inside goes with it. This can’t be undone.",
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
